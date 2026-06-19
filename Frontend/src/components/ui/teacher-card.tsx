"use client";

import { Card, CardContent } from "./card";
import { Badge } from "./badge";

export interface TeacherCardProps {
  name: string;
  role: string;
  description: string;
  avatar: string;
  tags: string[];
  className?: string;
}

export const TeacherCard = ({
  name,
  role,
  description,
  avatar,
  tags,
  className = "",
}: TeacherCardProps): JSX.Element => {
  return (
    <Card className={`flex-1 overflow-hidden rounded-[24px] lg:rounded-[32px] border-0 shadow-[0_10px_30px_rgba(6,85,103,0.07)] bg-white transition-shadow hover:shadow-[0_20px_50px_rgba(6,85,103,0.12)] ${className}`}>
      <CardContent className="flex h-full flex-col items-center gap-4 sm:gap-5 lg:gap-6 p-5 sm:p-6 lg:p-8 text-center">

        {/* Avatar */}
        <div className="relative h-20 w-20 sm:h-28 sm:w-28 lg:h-40 lg:w-40 shrink-0">
          <div className="absolute inset-0 rounded-full bg-[#E5F3F5] scale-105" />
          <div className="relative h-full w-full overflow-hidden rounded-full border-[3px] lg:border-4 border-white">
            <img className="h-full w-full object-cover" src={avatar} alt={name} />
          </div>
        </div>

        {/* Name + role */}
        <div>
          <h3 className="font-['Nunito'] text-[16px] sm:text-[19px] lg:text-[24px] font-[900] text-[#065567] leading-tight">
            {name}
          </h3>
          <p className="mt-0.5 font-['Nunito'] text-[12px] sm:text-[13px] lg:text-[14px] font-bold text-[#FF8566]">
            {role}
          </p>
        </div>

        {/* Description */}
        <p className="font-['Noto_Sans_Arabic'] text-[12px] sm:text-[13px] lg:text-[16px] font-normal leading-[1.7] lg:leading-[1.8] text-[#065567]">
          {description}
        </p>

        {/* Tags */}
        <div className="mt-auto flex flex-wrap justify-center gap-1.5 sm:gap-2">
          {tags.map((tag) => (
            <Badge
              key={tag}
              className="bg-[#E5F3F5] text-[#065567] hover:bg-[#D4EAEB] border-0 font-['Nunito'] font-bold px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-[11px]"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default TeacherCard;
