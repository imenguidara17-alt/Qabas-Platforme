"use client";

import { Quote } from "lucide-react";
import { Card, CardContent } from "./card";
import { Badge } from "./badge";

export interface TestimonialCardProps {
  name: string;
  age: string;
  text: string;
  image: string;
  color?: string;
  tags?: string[];
  className?: string;
}

export const TestimonialCard = ({
  name,
  age,
  text,
  image,
  color = "bg-white",
  tags = [],
  className = "",
}: TestimonialCardProps): JSX.Element => {
  return (
    <Card className={`relative overflow-hidden rounded-[40px] ${color} border-4 border-white shadow-xl ${className}`}>
      <CardContent className="flex flex-col items-center gap-6 p-10 text-center">
        <div className="relative">
          <img
            src={image}
            alt={name}
            className="mx-auto h-24 w-24 rounded-full border-4 border-white shadow-md object-cover"
          />
          <div className="absolute -bottom-2 -right-2 bg-[#F26649] p-2 rounded-full text-white">
            <Quote size={16} fill="white" />
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="font-heading-heading-3 text-[24px] text-[#065567] font-bold">
            {name}, <span className="text-[#10878B]">{age}</span>
          </h4>
          <p className="font-body-body text-[#334155] italic text-lg leading-relaxed">
            "{text}"
          </p>
        </div>

        {tags.length > 0 && (
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {tags.map((tag) => (
              <Badge
                key={tag}
                className="bg-[#E5F3F5] text-[#065567] border-0 font-['Nunito'] font-bold px-3 py-1 rounded-full text-[11px]"
              >
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default TestimonialCard;
