
const API_BASE_URL = "http://localhost:5000/api";

// ─── Shared types ─────────────────────────────────────────────────────────────

/** User document returned by the backend (password always stripped). */
export interface UserData {
  _id:         string;
  nom:         string;
  prenom:      string;
  email:       string;
  telephone:   string;
  nationality: string;
  role:        "admin" | "teacher" | "parent" | "student";
  parent:      string | null;
  avatarUrl?:  string;
  createdAt:   string;
  updatedAt:   string;
}

/** Fields shared by every user-creation endpoint. */
interface UserBasePayload {
  nom:         string;
  prenom:      string;
  email:       string;
  telephone:   string;
  nationality: string;
  password:    string;
}

// ─── Request payload types ────────────────────────────────────────────────────

export type SignUpPayload        = UserBasePayload;
export type LoginPayload         = Pick<UserBasePayload, "email" | "password">;
export type CreateUserPayload    = UserBasePayload & { role: "admin" | "teacher" };
export type CreateStudentPayload = UserBasePayload;
export type SeedAdminPayload     = UserBasePayload & { secret: string };

// ─── Response types ───────────────────────────────────────────────────────────

/** Returned by POST /api/auth/login */
export interface LoginResponse {
  token: string;
  user:  UserData;
}

/** Returned by signup / create-user / create-student / seed-admin */
export interface CreateUserResponse {
  model:   UserData;
  message: string;
}

// ─── Fetch helper ─────────────────────────────────────────────────────────────

async function request<T>(
  endpoint: string,
  options:  RequestInit = {},
  token?:   string,
): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers as Record<string, string> ?? {}),
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    const message: string = data.message ?? data.error ?? "An unexpected error occurred.";
    throw new Error(message);
  }

  return data as T;
}

// ─── Auth service ─────────────────────────────────────────────────────────────

const authService = {
  /**
   * PUBLIC — Register a new parent account.
   * POST /api/auth/signup
   */
  signUp: (payload: SignUpPayload): Promise<CreateUserResponse> =>
    request<CreateUserResponse>("/auth/signup", {
      method: "POST",
      body:   JSON.stringify(payload),
    }),

  /**
   * PUBLIC — Authenticate any user (all roles).
   * POST /api/auth/login  →  { token, user }
   */
  login: (payload: LoginPayload): Promise<LoginResponse> =>
    request<LoginResponse>("/auth/login", {
      method: "POST",
      body:   JSON.stringify(payload),
    }),

  /**
   * PROTECTED (admin) — Create an admin or teacher account.
   * POST /api/auth/create-user  [loggedMiddleware + isAdmin]
   */
  createUserByAdmin: (payload: CreateUserPayload, token: string): Promise<CreateUserResponse> =>
    request<CreateUserResponse>(
      "/auth/create-user",
      { method: "POST", body: JSON.stringify(payload) },
      token,
    ),

  /**
   * PROTECTED (parent) — Create a student linked to the logged-in parent.
   * POST /api/auth/create-student  [loggedMiddleware + isParent]
   * parentId is extracted from JWT on the server — never send it in the body.
   */
  createStudentByParent: (payload: CreateStudentPayload, token: string): Promise<CreateUserResponse> =>
    request<CreateUserResponse>(
      "/auth/create-student",
      { method: "POST", body: JSON.stringify(payload) },
      token,
    ),

  /**
   * SEMI-PUBLIC — Bootstrap the very first admin (requires ADMIN_SECRET).
   * POST /api/auth/seed-admin
   */
  seedAdmin: (payload: SeedAdminPayload): Promise<CreateUserResponse> =>
    request<CreateUserResponse>("/auth/seed-admin", {
      method: "POST",
      body:   JSON.stringify(payload),
    }),
};

export default authService;