import { DashboardLayout } from "../../layouts/DashboardLayout";
import { SectionCard , Pill } from "../../components/ui-kit/SectionCard";
import { StatCard } from "../../components/ui-kit/StatCard";
import {
  ShoppingBag, Truck, Clock, CheckCircle2, XCircle, Eye, RotateCcw,
  Search, X, Download, Trash2, RefreshCw,
  Phone, MapPin, CreditCard, Package, AlertTriangle,
  CheckCheck, Circle, ChevronRight, Inbox,
  AlertCircle, Send, ExternalLink, MessageCircle, Ban,
  FileCheck, ArrowLeftRight, Info,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef, useCallback } from "react";


// ─── Types ────────────────────────────────────────────────────────────────────

type Tone = "green" | "yellow" | "teal" | "red";
type Status = "Delivered" | "In Progress" | "Pending" | "Cancelled";
type PayStatus = "Paid" | "Failed" | "Refunded";

interface TimelineEvent {
  label: string;
  time: string;
  done: boolean;
}

interface Order {
  id: string;
  customer: string;
  phone: string;
  email: string;
  address: string;
  items: number;
  itemList: { name: string; qty: number; price: number }[];
  total: number;
  pay: PayStatus;
  st: Status;
  tone: Tone;
  date: string;
  note?: string;
  timeline: TimelineEvent[];
  deliveryStep?: number;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const INITIAL_ORDERS: Order[] = [
  {
    id: "#QB-1024", customer: "Fatima Z.", phone: "+1 555-0101", email: "fatima.z@email.com",
    address: "142 Oak Street, Springfield, IL 62701",
    items: 2, total: 49.80, pay: "Paid", st: "Delivered", tone: "green", date: "Oct 23",
    itemList: [{ name: "Ceramic Bowl Set", qty: 1, price: 29.90 }, { name: "Linen Napkins", qty: 1, price: 19.90 }],
    timeline: [
      { label: "Order placed", time: "Oct 23, 09:12", done: true },
      { label: "Payment confirmed", time: "Oct 23, 09:13", done: true },
      { label: "Prepared & packed", time: "Oct 23, 11:30", done: true },
      { label: "Shipped", time: "Oct 23, 14:00", done: true },
      { label: "Delivered", time: "Oct 23, 17:45", done: true },
    ],
    deliveryStep: 3,
  },
  {
    id: "#QB-1023", customer: "Omar K.", phone: "+1 555-0102", email: "omar.k@email.com",
    address: "88 Maple Ave, Denver, CO 80202",
    items: 1, total: 24.90, pay: "Paid", st: "In Progress", tone: "yellow", date: "Oct 23",
    itemList: [{ name: "Spice Blend Box", qty: 1, price: 24.90 }],
    timeline: [
      { label: "Order placed", time: "Oct 23, 10:00", done: true },
      { label: "Payment confirmed", time: "Oct 23, 10:01", done: true },
      { label: "Prepared & packed", time: "Oct 23, 13:00", done: true },
      { label: "Shipped", time: "Oct 23, 15:30", done: true },
      { label: "Delivered", time: "—", done: false },
    ],
    deliveryStep: 2,
    note: "Driver en route — ETA 45 min",
  },
  {
    id: "#QB-1022", customer: "Sara A.", phone: "+1 555-0103", email: "sara.a@email.com",
    address: "7 Pine Road, Austin, TX 78701",
    items: 3, total: 78.50, pay: "Paid", st: "Pending", tone: "teal", date: "Oct 22",
    itemList: [
      { name: "Olive Oil 500ml", qty: 2, price: 18.00 },
      { name: "Date Syrup", qty: 1, price: 22.50 },
      { name: "Herbal Tea Set", qty: 1, price: 20.00 },
    ],
    timeline: [
      { label: "Order placed", time: "Oct 22, 14:20", done: true },
      { label: "Payment confirmed", time: "Oct 22, 14:21", done: true },
      { label: "Prepared & packed", time: "—", done: false },
      { label: "Shipped", time: "—", done: false },
      { label: "Delivered", time: "—", done: false },
    ],
    deliveryStep: 0,
  },
  {
    id: "#QB-1021", customer: "Hamza Z.", phone: "+1 555-0104", email: "hamza.z@email.com",
    address: "33 Birch Lane, Seattle, WA 98101",
    items: 1, total: 199.00, pay: "Failed", st: "Cancelled", tone: "red", date: "Oct 22",
    itemList: [{ name: "Handwoven Rug (2×3m)", qty: 1, price: 199.00 }],
    note: "Card declined — insufficient funds",
    timeline: [
      { label: "Order placed", time: "Oct 22, 08:55", done: true },
      { label: "Payment failed", time: "Oct 22, 08:56", done: true },
      { label: "Order cancelled", time: "Oct 22, 09:05", done: true },
    ],
    deliveryStep: undefined,
  },
  {
    id: "#QB-1020", customer: "Lina K.", phone: "+1 555-0105", email: "lina.k@email.com",
    address: "210 Elm Street, Boston, MA 02101",
    items: 2, total: 39.40, pay: "Paid", st: "Delivered", tone: "green", date: "Oct 21",
    itemList: [{ name: "Argan Oil 100ml", qty: 2, price: 19.70 }],
    timeline: [
      { label: "Order placed", time: "Oct 21, 11:00", done: true },
      { label: "Payment confirmed", time: "Oct 21, 11:01", done: true },
      { label: "Prepared & packed", time: "Oct 21, 13:15", done: true },
      { label: "Shipped", time: "Oct 21, 15:00", done: true },
      { label: "Delivered", time: "Oct 21, 18:20", done: true },
    ],
    deliveryStep: 3,
  },
  {
    id: "#QB-1019", customer: "Karim H.", phone: "+1 555-0106", email: "karim.h@email.com",
    address: "55 Cedar Blvd, Miami, FL 33101",
    items: 1, total: 29.00, pay: "Paid", st: "Delivered", tone: "green", date: "Oct 20",
    itemList: [{ name: "Rose Water 200ml", qty: 1, price: 29.00 }],
    timeline: [
      { label: "Order placed", time: "Oct 20, 09:30", done: true },
      { label: "Payment confirmed", time: "Oct 20, 09:31", done: true },
      { label: "Prepared & packed", time: "Oct 20, 11:00", done: true },
      { label: "Shipped", time: "Oct 20, 13:00", done: true },
      { label: "Delivered", time: "Oct 20, 16:50", done: true },
    ],
    deliveryStep: 3,
  },
];

const SAVED_VIEWS: { label: string; filterFn: (o: Order) => boolean }[] = [
  { label: "All Orders",      filterFn: () => true },
  { label: "Pending",         filterFn: (o) => o.st === "Pending" },
  { label: "To Prepare",      filterFn: (o) => o.st === "Pending" },
  { label: "In Delivery",     filterFn: (o) => o.st === "In Progress" },
  { label: "Payment Issues",  filterFn: (o) => o.pay === "Failed" },
  { label: "Refunds",         filterFn: (o) => o.pay === "Refunded" },
];

const DELIVERY_STEPS = ["Preparation", "Shipped", "En Route", "Delivered"];

function matchesSearch(o: Order, q: string) {
  const lq = q.toLowerCase();
  return o.id.toLowerCase().includes(lq) || o.customer.toLowerCase().includes(lq) || o.phone.includes(lq);
}

// ─── Toast ────────────────────────────────────────────────────────────────────

interface Toast { id: number; msg: string; type: "success" | "error" | "info" }

function ToastStack({ toasts, dismiss }: { toasts: Toast[]; dismiss: (id: number) => void }) {
  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            className={`pointer-events-auto flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium shadow-lg backdrop-blur-sm ${
              t.type === "success" ? "border-green/30 bg-green/10 text-green"
                : t.type === "error" ? "border-red/30 bg-red/10 text-red"
                  : "border-teal/30 bg-teal/10 text-teal"
            }`}
          >
            {t.type === "success" ? <CheckCircle2 className="h-4 w-4" /> : t.type === "error" ? <XCircle className="h-4 w-4" /> : <Info className="h-4 w-4" />}
            {t.msg}
            <button onClick={() => dismiss(t.id)} className="ml-2 opacity-60 hover:opacity-100"><X className="h-3 w-3" /></button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

// ─── Confirm Dialog ───────────────────────────────────────────────────────────

function ConfirmDialog({
  open, title, body, confirmLabel, confirmVariant, onConfirm, onCancel,
}: {
  open: boolean; title: string; body: string; confirmLabel: string;
  confirmVariant: "red" | "teal"; onConfirm: () => void; onCancel: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onCancel} />
          <motion.div
            className="fixed left-1/2 top-1/2 z-[70] w-full max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-border bg-background p-6 shadow-2xl"
            initial={{ opacity: 0, scale: 0.93 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.93 }}
          >
            <h3 className="mb-1 text-base font-bold">{title}</h3>
            <p className="mb-5 text-sm text-muted-foreground">{body}</p>
            <div className="flex justify-end gap-2">
              <button onClick={onCancel} className="rounded-lg border border-border px-4 py-2 text-sm font-semibold hover:bg-muted transition-colors">Cancel</button>
              <button
                onClick={onConfirm}
                className={`rounded-lg px-4 py-2 text-sm font-semibold text-white transition-colors ${confirmVariant === "red" ? "bg-red hover:bg-red/80" : "bg-teal hover:bg-teal/80"}`}
              >
                {confirmLabel}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ─── Reason Modal ─────────────────────────────────────────────────────────────

function ReasonModal({ open, title, body, onClose }: { open: boolean; title: string; body: string; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.div
            className="fixed left-1/2 top-1/2 z-[70] w-full max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-border bg-background p-6 shadow-2xl"
            initial={{ opacity: 0, scale: 0.93 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.93 }}
          >
            <div className="mb-3 flex items-center gap-2">
              <div className="grid h-8 w-8 place-items-center rounded-lg bg-red/10"><AlertCircle className="h-4 w-4 text-red" /></div>
              <h3 className="text-base font-bold">{title}</h3>
            </div>
            <p className="mb-5 rounded-lg border border-red/20 bg-red/5 px-3 py-2 text-sm text-red">{body}</p>
            <button onClick={onClose} className="w-full rounded-lg border border-border px-4 py-2 text-sm font-semibold hover:bg-muted transition-colors">Close</button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ─── Delivery Progress ────────────────────────────────────────────────────────

function DeliveryProgress({ step }: { step: number }) {
  return (
    <div>
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Delivery Progress</p>
      <div className="flex items-start">
        {DELIVERY_STEPS.map((s, i) => (
          <div key={s} className="flex flex-1 flex-col items-center">
            <div className="flex w-full items-center">
              {i > 0 && <div className={`h-0.5 flex-1 transition-colors ${i <= step ? "bg-teal" : "bg-border"}`} />}
              <div className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 transition-colors ${
                i < step ? "border-teal bg-teal text-white" : i === step ? "border-teal bg-background text-teal" : "border-border bg-background text-muted-foreground"
              }`}>
                {i < step ? <CheckCheck className="h-3.5 w-3.5" /> : <Circle className="h-2.5 w-2.5" />}
              </div>
              {i < DELIVERY_STEPS.length - 1 && <div className={`h-0.5 flex-1 transition-colors ${i < step ? "bg-teal" : "bg-border"}`} />}
            </div>
            <span className={`mt-1.5 text-center text-[10px] font-medium ${i <= step ? "text-teal" : "text-muted-foreground"}`}>{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Timeline ─────────────────────────────────────────────────────────────────

function Timeline({ events }: { events: TimelineEvent[] }) {
  return (
    <div>
      {events.map((e, i) => (
        <div key={i} className="flex gap-3">
          <div className="flex flex-col items-center">
            <div className={`mt-1 h-5 w-5 shrink-0 rounded-full border-2 grid place-items-center ${e.done ? "border-teal bg-teal/10" : "border-border bg-background"}`}>
              {e.done && <CheckCircle2 className="h-3 w-3 text-teal" />}
            </div>
            {i < events.length - 1 && <div className={`mt-1 w-0.5 flex-1 min-h-[20px] ${e.done ? "bg-teal/30" : "bg-border"}`} />}
          </div>
          <div className="pb-4">
            <p className={`text-sm font-medium ${e.done ? "text-foreground" : "text-muted-foreground"}`}>{e.label}</p>
            <p className="text-xs text-muted-foreground">{e.time}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Drawer ───────────────────────────────────────────────────────────────────

function OrderDrawer({
  order, onClose, allOrders, onUpdateOrder, onToast,
}: {
  order: Order | null;
  onClose: () => void;
  allOrders: Order[];
  onUpdateOrder: (id: string, patch: Partial<Order>) => void;
  onToast: (msg: string, type?: Toast["type"]) => void;
}) {
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [reasonOpen, setReasonOpen] = useState(false);
  const [refundConfirmOpen, setRefundConfirmOpen] = useState(false);

  const customerOrders = allOrders.filter((o) => o.customer === order?.customer && o.id !== order?.id);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  if (!order) return null;

  // ── Action handlers ────────────────────────────────────────────────────
  const handlePrepare = () => {
    onUpdateOrder(order.id, {
      st: "In Progress", tone: "yellow",
      deliveryStep: 1,
      timeline: [
        ...order.timeline.slice(0, 2),
        { label: "Prepared & packed", time: new Date().toLocaleString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }), done: true },
        { label: "Shipped", time: "—", done: false },
        { label: "Delivered", time: "—", done: false },
      ],
    });
    onToast(`Order ${order.id} marked as In Progress`, "success");
  };

  const handleCancel = () => {
    setConfirmOpen(true);
  };

  const doCancel = () => {
    onUpdateOrder(order.id, {
      st: "Cancelled", tone: "red", pay: order.pay === "Paid" ? "Refunded" : "Failed",
      timeline: [
        ...order.timeline.filter((e) => e.done),
        { label: "Order cancelled", time: new Date().toLocaleString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }), done: true },
      ],
    });
    setConfirmOpen(false);
    onToast(`Order ${order.id} cancelled`, "error");
    onClose();
  };

  const handleTrackDelivery = () => {
    onToast(`Opening live tracking for ${order.id}…`, "info");
    window.open("https://maps.google.com", "_blank");
  };

  const handleContactDriver = () => {
    onToast(`Initiating call to driver for ${order.id}`, "info");
    window.open(`tel:+15550199`, "_self");
  };

  const handleViewProof = () => {
    onToast(`Loading delivery proof for ${order.id}…`, "info");
  };

  const handleRefund = () => {
    setRefundConfirmOpen(true);
  };

  const doRefund = () => {
    onUpdateOrder(order.id, { pay: "Refunded" });
    setRefundConfirmOpen(false);
    onToast(`Refund issued for ${order.id}`, "success");
  };

  const handleViewReason = () => {
    setReasonOpen(true);
  };

  const actionMap: Record<string, () => void> = {
    "Prepare Order": handlePrepare,
    "Cancel": handleCancel,
    "Track Delivery": handleTrackDelivery,
    "Contact Driver": handleContactDriver,
    "View Proof": handleViewProof,
    "Refund": handleRefund,
    "View Reason": handleViewReason,
  };

  const actions = getDrawerActions(order);

  return (
    <>
      <AnimatePresence>
        {true && (
          <>
            <motion.div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
            <motion.div
              className="fixed right-0 top-0 z-50 flex h-full w-full max-w-lg flex-col overflow-y-auto bg-background shadow-2xl"
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-border px-6 py-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Order</p>
                  <h2 className="text-xl font-bold text-teal">{order.id}</h2>
                </div>
                <div className="flex items-center gap-2">
                  <Pill tone={order.tone}>{order.st}</Pill>
                  <button onClick={onClose} className="grid h-8 w-8 place-items-center rounded-lg hover:bg-muted transition-colors">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 space-y-5 px-6 py-5">
                {/* Recommended actions */}
                {actions.length > 0 && (
                  <div className="rounded-xl border border-teal/20 bg-teal/5 p-4">
                    <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-teal">Recommended Actions</p>
                    <div className="flex flex-wrap gap-2">
                      {actions.map((a) => {
                        const Icon = a.icon;
                        const colors = {
                          teal: "bg-teal/10 text-teal hover:bg-teal/20 border-teal/20",
                          red: "bg-red/10 text-red hover:bg-red/20 border-red/20",
                          yellow: "bg-yellow/10 text-yellow hover:bg-yellow/20 border-yellow/20",
                        };
                        return (
                          <button
                            key={a.label}
                            onClick={() => actionMap[a.label]?.()}
                            className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${colors[a.variant]}`}
                          >
                            <Icon className="h-3.5 w-3.5" /> {a.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Exception note */}
                {order.note && (
                  <div className="flex gap-2 rounded-xl border border-red/20 bg-red/5 p-3">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red" />
                    <p className="text-sm text-red">{order.note}</p>
                  </div>
                )}

                {/* Delivery progress */}
                {order.st === "In Progress" && order.deliveryStep !== undefined && (
                  <div className="rounded-xl border border-border p-4">
                    <DeliveryProgress step={order.deliveryStep} />
                  </div>
                )}

                {/* Customer info */}
                <div className="rounded-xl border border-border p-4 space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Customer</p>
                  <div className="flex items-center gap-2">
                    <div className="grid h-9 w-9 place-items-center rounded-full bg-teal/10 text-teal font-bold text-sm">{order.customer[0]}</div>
                    <div>
                      <p className="font-semibold">{order.customer}</p>
                      <p className="text-xs text-muted-foreground">{order.email}</p>
                    </div>
                  </div>
                  <a href={`tel:${order.phone}`} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors w-fit">
                    <Phone className="h-3.5 w-3.5" />{order.phone}
                  </a>
                  <div className="flex items-start gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5 mt-0.5 shrink-0" />{order.address}
                  </div>
                  {customerOrders.length > 0 && (
                    <div className="border-t border-border pt-3 space-y-1">
                      <p className="text-xs font-semibold text-muted-foreground mb-2">Other orders from this customer</p>
                      {customerOrders.map((co) => (
                        <div key={co.id} className="flex items-center justify-between text-xs py-0.5">
                          <span className="text-teal font-mono">{co.id}</span>
                          <Pill tone={co.tone}>{co.st}</Pill>
                          <span className="text-muted-foreground">${co.total.toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Payment */}
                <div className="rounded-xl border border-border p-4 space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Payment</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm">
                      <CreditCard className="h-4 w-4 text-muted-foreground" />
                      <span>{order.pay === "Failed" ? "Payment failed" : order.pay === "Refunded" ? "Refund issued" : "Card ending ••4242"}</span>
                    </div>
                    <Pill tone={order.pay === "Paid" ? "green" : order.pay === "Refunded" ? "yellow" : "red"}>{order.pay}</Pill>
                  </div>
                  <div className="flex justify-between text-sm pt-1 border-t border-border">
                    <span className="text-muted-foreground">Order total</span>
                    <span className="font-bold">${order.total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Items */}
                <div className="rounded-xl border border-border p-4 space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Items ({order.items})</p>
                  {order.itemList.map((item) => (
                    <div key={item.name} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <Package className="h-3.5 w-3.5 text-muted-foreground" />
                        <span>{item.name}</span>
                        <span className="text-muted-foreground">×{item.qty}</span>
                      </div>
                      <span className="font-semibold">${(item.price * item.qty).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                {/* Timeline */}
                <div className="rounded-xl border border-border p-4">
                  <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Order Timeline</p>
                  <Timeline events={order.timeline} />
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Modals — rendered outside the drawer so z-index is always on top */}
      <ConfirmDialog
        open={confirmOpen}
        title="Cancel this order?"
        body={`Order ${order.id} for ${order.customer} will be cancelled${order.pay === "Paid" ? " and a refund will be issued" : ""}.`}
        confirmLabel="Yes, Cancel"
        confirmVariant="red"
        onConfirm={doCancel}
        onCancel={() => setConfirmOpen(false)}
      />
      <ConfirmDialog
        open={refundConfirmOpen}
        title="Issue a refund?"
        body={`A full refund of $${order.total.toFixed(2)} will be issued to ${order.customer}.`}
        confirmLabel="Issue Refund"
        confirmVariant="teal"
        onConfirm={doRefund}
        onCancel={() => setRefundConfirmOpen(false)}
      />
      <ReasonModal
        open={reasonOpen}
        title="Cancellation Reason"
        body={order.note ?? "No reason provided."}
        onClose={() => setReasonOpen(false)}
      />
    </>
  );
}

// ─── Drawer action defs (icons only, logic in drawer) ────────────────────────

function getDrawerActions(order: Order) {
  switch (order.st) {
    case "Pending":
      return [
        { label: "Prepare Order", icon: Package, variant: "teal" as const },
        { label: "Cancel", icon: Ban, variant: "red" as const },
      ];
    case "In Progress":
      return [
        { label: "Track Delivery", icon: ExternalLink, variant: "yellow" as const },
        { label: "Contact Driver", icon: Phone, variant: "teal" as const },
      ];
    case "Delivered":
      return [
        { label: "View Proof", icon: FileCheck, variant: "teal" as const },
        { label: "Refund", icon: ArrowLeftRight, variant: "red" as const },
      ];
    case "Cancelled":
      return [
        { label: "View Reason", icon: AlertCircle, variant: "red" as const },
      ];
    default:
      return [];
  }
}

// ─── Row-level contextual action buttons ─────────────────────────────────────

function RowActions({
  order,
  onPrepare,
  onCancel,
  onTrack,
  onViewReason,
}: {
  order: Order;
  onPrepare: () => void;
  onCancel: () => void;
  onTrack: () => void;
  onViewReason: () => void;
}) {
  switch (order.st) {
    case "Pending":
      return (
        <div className="flex justify-end gap-1.5">
          <button
            title="Prepare order"
            onClick={(e) => { e.stopPropagation(); onPrepare(); }}
            className="grid h-8 w-8 place-items-center rounded-lg bg-teal/10 text-teal hover:bg-teal/20 transition-colors"
          ><Package className="h-4 w-4" /></button>
          <button
            title="Cancel order"
            onClick={(e) => { e.stopPropagation(); onCancel(); }}
            className="grid h-8 w-8 place-items-center rounded-lg bg-red/10 text-red hover:bg-red/20 transition-colors"
          ><Ban className="h-4 w-4" /></button>
        </div>
      );
    case "In Progress":
      return (
        <div className="flex justify-end gap-1.5">
          <button
            title="Track delivery"
            onClick={(e) => { e.stopPropagation(); onTrack(); }}
            className="grid h-8 w-8 place-items-center rounded-lg bg-yellow/10 text-yellow hover:bg-yellow/20 transition-colors"
          ><Truck className="h-4 w-4" /></button>
          <button
            title="Contact driver"
            onClick={(e) => { e.stopPropagation(); window.open("tel:+15550199", "_self"); }}
            className="grid h-8 w-8 place-items-center rounded-lg bg-teal/10 text-teal hover:bg-teal/20 transition-colors"
          ><Phone className="h-4 w-4" /></button>
        </div>
      );
    case "Delivered":
      return (
        <div className="flex justify-end gap-1.5">
          <button
            title="View delivery proof"
            onClick={(e) => e.stopPropagation()}
            className="grid h-8 w-8 place-items-center rounded-lg bg-teal/10 text-teal hover:bg-teal/20 transition-colors"
          ><Eye className="h-4 w-4" /></button>
          <button
            title="Refund"
            onClick={(e) => e.stopPropagation()}
            className="grid h-8 w-8 place-items-center rounded-lg bg-red/10 text-red hover:bg-red/20 transition-colors"
          ><RotateCcw className="h-4 w-4" /></button>
        </div>
      );
    case "Cancelled":
      return (
        <div className="flex justify-end gap-1.5">
          <button
            title="View cancellation reason"
            onClick={(e) => { e.stopPropagation(); onViewReason(); }}
            className="grid h-8 w-8 place-items-center rounded-lg bg-red/10 text-red hover:bg-red/20 transition-colors"
          ><AlertCircle className="h-4 w-4" /></button>
        </div>
      );
    default:
      return null;
  }
}

// ─── Status-change dropdown ───────────────────────────────────────────────────

const STATUS_OPTIONS: { label: Status; tone: Tone }[] = [
  { label: "Pending", tone: "teal" },
  { label: "In Progress", tone: "yellow" },
  { label: "Delivered", tone: "green" },
  { label: "Cancelled", tone: "red" },
];

function BulkStatusDropdown({ onSelect }: { onSelect: (s: Status) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((p) => !p)}
        className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-muted transition-colors"
      >
        <RefreshCw className="h-3.5 w-3.5" /> Change Status
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }}
            className="absolute left-0 top-full z-20 mt-1 min-w-[140px] rounded-xl border border-border bg-background shadow-xl py-1"
          >
            {STATUS_OPTIONS.map((s) => (
              <button
                key={s.label}
                onClick={() => { onSelect(s.label); setOpen(false); }}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium hover:bg-muted transition-colors text-left"
              >
                <Pill tone={s.tone}>{s.label}</Pill>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

function Orders() {
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [search, setSearch] = useState("");
  const [activeView, setActiveView] = useState(0);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [drawerOrder, setDrawerOrder] = useState<Order | null>(null);
  const [focusedIdx, setFocusedIdx] = useState<number>(-1);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [toastId, setToastId] = useState(0);
  const [rowCancelId, setRowCancelId] = useState<string | null>(null);
  const [rowReasonId, setRowReasonId] = useState<string | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const rowRefs = useRef<(HTMLTableRowElement | null)[]>([]);

  const addToast = useCallback((msg: string, type: Toast["type"] = "success") => {
    const id = toastId + 1;
    setToastId(id);
    setToasts((p) => [...p, { id, msg, type }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3500);
  }, [toastId]);

  const dismissToast = (id: number) => setToasts((p) => p.filter((t) => t.id !== id));

  const updateOrder = useCallback((id: string, patch: Partial<Order>) => {
    setOrders((prev) => prev.map((o) => o.id === id ? { ...o, ...patch } : o));
    setDrawerOrder((prev) => prev?.id === id ? { ...prev, ...patch } as Order : prev);
  }, []);

  // keep drawerOrder in sync when orders change
  useEffect(() => {
    if (drawerOrder) {
      const updated = orders.find((o) => o.id === drawerOrder.id);
      if (updated) setDrawerOrder(updated);
    }
  }, [orders]);

  // ── Filtering ────────────────────────────────────────────────────────────
  const filtered = orders.filter((o) => {
    if (search && !matchesSearch(o, search)) return false;
    return SAVED_VIEWS[activeView].filterFn(o);
  });

  // ── Priority queue stats ─────────────────────────────────────────────────
  const awaitingPrep = orders.filter((o) => o.st === "Pending").length;
  const failedPayments = orders.filter((o) => o.pay === "Failed").length;
  const inDelivery = orders.filter((o) => o.st === "In Progress").length;

  // ── Keyboard navigation ──────────────────────────────────────────────────
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      if (e.key === "/" && tag !== "INPUT") { e.preventDefault(); searchRef.current?.focus(); return; }
      if (e.key === "Escape") {
        if (drawerOrder) { setDrawerOrder(null); return; }
        setSearch(""); searchRef.current?.blur(); return;
      }
      if (e.key === "ArrowDown" && tag !== "INPUT") { e.preventDefault(); setFocusedIdx((p) => Math.min(p + 1, filtered.length - 1)); }
      if (e.key === "ArrowUp" && tag !== "INPUT") { e.preventDefault(); setFocusedIdx((p) => Math.max(p - 1, 0)); }
      if (e.key === "Enter" && tag !== "INPUT" && focusedIdx >= 0) { setDrawerOrder(filtered[focusedIdx]); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [drawerOrder, filtered, focusedIdx]);

  useEffect(() => { rowRefs.current[focusedIdx]?.scrollIntoView({ block: "nearest" }); }, [focusedIdx]);

  // ── Bulk selection ───────────────────────────────────────────────────────
  const toggleAll = () => setSelectedIds(selectedIds.size === filtered.length ? new Set() : new Set(filtered.map((o) => o.id)));
  const toggleOne = (id: string) => setSelectedIds((prev) => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const allSelected = selectedIds.size === filtered.length && filtered.length > 0;
  const someSelected = selectedIds.size > 0;

  // ── Bulk action handlers ─────────────────────────────────────────────────
  const bulkPrepare = () => {
    const ids = [...selectedIds];
    ids.forEach((id) => {
      const o = orders.find((x) => x.id === id);
      if (o?.st === "Pending") updateOrder(id, { st: "In Progress", tone: "yellow", deliveryStep: 1 });
    });
    addToast(`${ids.length} order(s) marked as In Progress`, "success");
    setSelectedIds(new Set());
  };

  const bulkExport = () => {
    const rows = orders.filter((o) => selectedIds.has(o.id));
    const csv = ["ID,Customer,Total,Status,Payment,Date",
      ...rows.map((o) => `${o.id},${o.customer},$${o.total.toFixed(2)},${o.st},${o.pay},${o.date}`)
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "orders-export.csv"; a.click();
    URL.revokeObjectURL(url);
    addToast(`Exported ${rows.length} orders as CSV`, "success");
  };

  const bulkCancel = () => {
    const ids = [...selectedIds];
    ids.forEach((id) => {
      const o = orders.find((x) => x.id === id);
      if (o && o.st !== "Cancelled" && o.st !== "Delivered") {
        updateOrder(id, { st: "Cancelled", tone: "red" });
      }
    });
    addToast(`${ids.length} order(s) cancelled`, "error");
    setSelectedIds(new Set());
  };

  const bulkChangeStatus = (st: Status) => {
    const toneMap: Record<Status, Tone> = { Delivered: "green", "In Progress": "yellow", Pending: "teal", Cancelled: "red" };
    [...selectedIds].forEach((id) => updateOrder(id, { st, tone: toneMap[st] }));
    addToast(`${selectedIds.size} order(s) → ${st}`, "success");
    setSelectedIds(new Set());
  };

  // ── Row-level quick actions ──────────────────────────────────────────────
  const rowPrepare = (id: string) => {
    const o = orders.find((x) => x.id === id)!;
    updateOrder(id, {
      st: "In Progress", tone: "yellow", deliveryStep: 1,
      timeline: [
        ...o.timeline.slice(0, 2),
        { label: "Prepared & packed", time: new Date().toLocaleString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }), done: true },
        { label: "Shipped", time: "—", done: false },
        { label: "Delivered", time: "—", done: false },
      ],
    });
    addToast(`${id} is now In Progress`, "success");
  };

  const rowTrack = () => { addToast("Opening live map…", "info"); window.open("https://maps.google.com", "_blank"); };

  return (
    <DashboardLayout title="Orders">
      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Orders", value: "1,284", delta: 11.4, tone: "teal" as const, icon: ShoppingBag },
          { label: "Delivered", value: "1,058", delta: 9.2, tone: "green" as const, icon: CheckCircle2 },
          { label: "In Progress", value: "186", delta: 4.1, tone: "yellow" as const, icon: Truck },
          { label: "Cancelled", value: "40", delta: -3.2, tone: "red" as const, icon: XCircle },
        ].map((s) => (
          <motion.div key={s.label} whileHover={{ y: -6, scale: 1.02 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
            <StatCard label={s.label} value={s.value} delta={s.delta} tone={s.tone} icon={s.icon} />
          </motion.div>
        ))}
      </div>

      {/* Priority queue — right-aligned */}
      {(awaitingPrep > 0 || failedPayments > 0 || inDelivery > 0) && (
        <div className="mt-4 flex flex-wrap justify-end gap-3">
          {awaitingPrep > 0 && (
            <button onClick={() => setActiveView(1)} className="flex items-center gap-2 rounded-xl border border-teal/30 bg-teal/5 px-4 py-2 text-sm font-semibold text-teal hover:bg-teal/10 transition-colors">
              <Inbox className="h-4 w-4" />{awaitingPrep} awaiting preparation<ChevronRight className="h-3.5 w-3.5" />
            </button>
          )}
          {failedPayments > 0 && (
            <button onClick={() => setActiveView(4)} className="flex items-center gap-2 rounded-xl border border-red/30 bg-red/5 px-4 py-2 text-sm font-semibold text-red hover:bg-red/10 transition-colors">
              <AlertCircle className="h-4 w-4" />{failedPayments} failed payment{failedPayments > 1 ? "s" : ""}<ChevronRight className="h-3.5 w-3.5" />
            </button>
          )}
          {inDelivery > 0 && (
            <button onClick={() => setActiveView(3)} className="flex items-center gap-2 rounded-xl border border-yellow/30 bg-yellow/5 px-4 py-2 text-sm font-semibold text-yellow hover:bg-yellow/10 transition-colors">
              <Truck className="h-4 w-4" />{inDelivery} in delivery<ChevronRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      )}

      {/* Main table card */}
      <SectionCard className="mt-6" title="">
        {/* Saved view tabs */}
        <div className="mb-4 flex items-center gap-1 overflow-x-auto border-b border-border pb-3">
          {SAVED_VIEWS.map((v, i) => (
            <button
              key={v.label}
              onClick={() => { setActiveView(i); setSelectedIds(new Set()); }}
              className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${activeView === i ? "bg-teal text-white" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
            >
              {v.label}
            </button>
          ))}
        </div>

        {/* Search + bulk bar */}
        <div className="mb-4 flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              ref={searchRef}
              type="text"
              placeholder="Search orders, customers, phones… (press /)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-border bg-background py-2 pl-9 pr-9 text-sm outline-none focus:border-teal transition-colors placeholder:text-muted-foreground"
            />
            {search && (
              <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2">
                <X className="h-3.5 w-3.5 text-muted-foreground" />
              </button>
            )}
          </div>

          <AnimatePresence>
            {someSelected && (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-semibold text-muted-foreground">{selectedIds.size} selected</span>
                <button onClick={bulkPrepare} className="flex items-center gap-1.5 rounded-lg border border-teal/30 bg-teal/10 px-3 py-1.5 text-xs font-semibold text-teal hover:bg-teal/20 transition-colors">
                  <Package className="h-3.5 w-3.5" /> Prepare
                </button>
                <button onClick={bulkExport} className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-muted transition-colors">
                  <Download className="h-3.5 w-3.5" /> Export
                </button>
                <BulkStatusDropdown onSelect={bulkChangeStatus} />
                <button onClick={bulkCancel} className="flex items-center gap-1.5 rounded-lg border border-red/30 bg-red/10 px-3 py-1.5 text-xs font-semibold text-red hover:bg-red/20 transition-colors">
                  <Trash2 className="h-3.5 w-3.5" /> Cancel
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <p className="ml-auto shrink-0 text-xs text-muted-foreground hidden sm:block">
            ↑↓ navigate · Enter open · / search · Esc close
          </p>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[11px] uppercase tracking-wider text-muted-foreground">
                <th className="px-3 py-3 w-10">
                  <input type="checkbox" checked={allSelected} onChange={toggleAll} className="h-4 w-4 rounded accent-teal cursor-pointer" />
                </th>
                <th className="px-3 py-3 font-semibold">Order</th>
                <th className="px-3 py-3 font-semibold">Customer</th>
                <th className="px-3 py-3 font-semibold">Items</th>
                <th className="px-3 py-3 font-semibold">Total</th>
                <th className="px-3 py-3 font-semibold">Payment</th>
                <th className="px-3 py-3 font-semibold">Status</th>
                <th className="px-3 py-3 font-semibold">Date</th>
                <th className="px-3 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-3 py-12 text-center text-muted-foreground text-sm">No orders match your search or filter.</td>
                </tr>
              ) : (
                filtered.map((o, idx) => {
                  const isFocused = focusedIdx === idx;
                  const isSelected = selectedIds.has(o.id);
                  return (
                    <tr
                      key={o.id}
                      ref={(el) => { rowRefs.current[idx] = el; }}
                      tabIndex={0}
                      onClick={() => setDrawerOrder(o)}
                      onFocus={() => setFocusedIdx(idx)}
                      className={`border-t border-border/70 cursor-pointer transition-colors ${isFocused ? "bg-teal/5 outline outline-1 outline-teal/30" : "hover:bg-muted/40"} ${isSelected ? "bg-teal/5" : ""}`}
                    >
                      <td className="px-3 py-3.5" onClick={(e) => e.stopPropagation()}>
                        <input type="checkbox" checked={isSelected} onChange={() => toggleOne(o.id)} className="h-4 w-4 rounded accent-teal cursor-pointer" />
                      </td>
                      <td className="px-3 py-3.5 font-bold text-teal font-mono">{o.id}</td>
                      <td className="px-3 py-3.5">
                        <div>
                          <p className="font-medium">{o.customer}</p>
                          <p className="text-xs text-muted-foreground">{o.phone}</p>
                        </div>
                      </td>
                      <td className="px-3 py-3.5 text-muted-foreground">{o.items}</td>
                      <td className="px-3 py-3.5 font-bold">${o.total.toFixed(2)}</td>
                      <td className="px-3 py-3.5">
                        <Pill tone={o.pay === "Paid" ? "green" : o.pay === "Refunded" ? "yellow" : "red"}>{o.pay}</Pill>
                      </td>
                      <td className="px-3 py-3.5">
                        <Pill tone={o.tone}><Clock className="h-3 w-3" /> {o.st}</Pill>
                      </td>
                      <td className="px-3 py-3.5 text-muted-foreground">{o.date}</td>
                      <td className="px-3 py-3.5" onClick={(e) => e.stopPropagation()}>
                        <RowActions
                          order={o}
                          onPrepare={() => rowPrepare(o.id)}
                          onCancel={() => setRowCancelId(o.id)}
                          onTrack={rowTrack}
                          onViewReason={() => setRowReasonId(o.id)}
                        />
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </SectionCard>

      {/* Quick-view drawer */}
      <AnimatePresence>
        {drawerOrder && (
          <OrderDrawer
            key={drawerOrder.id}
            order={drawerOrder}
            onClose={() => setDrawerOrder(null)}
            allOrders={orders}
            onUpdateOrder={updateOrder}
            onToast={addToast}
          />
        )}
      </AnimatePresence>

      {/* Row-level cancel confirm */}
      <ConfirmDialog
        open={!!rowCancelId}
        title="Cancel this order?"
        body={rowCancelId ? `Order ${rowCancelId} will be cancelled.` : ""}
        confirmLabel="Yes, Cancel"
        confirmVariant="red"
        onConfirm={() => {
          if (rowCancelId) {
            const o = orders.find((x) => x.id === rowCancelId);
            updateOrder(rowCancelId, {
              st: "Cancelled", tone: "red",
              pay: o?.pay === "Paid" ? "Refunded" : o?.pay ?? "Failed",
            });
            addToast(`${rowCancelId} cancelled`, "error");
          }
          setRowCancelId(null);
        }}
        onCancel={() => setRowCancelId(null)}
      />

      {/* Row-level view reason */}
      <ReasonModal
        open={!!rowReasonId}
        title="Cancellation Reason"
        body={orders.find((o) => o.id === rowReasonId)?.note ?? "No reason provided."}
        onClose={() => setRowReasonId(null)}
      />

      {/* Toast stack */}
      <ToastStack toasts={toasts} dismiss={dismissToast} />
    </DashboardLayout>
  );
}
export default Orders;
