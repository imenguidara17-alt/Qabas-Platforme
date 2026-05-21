import { Card, CardContent } from "../../../../components/ui/card";
import { Button } from "../../../../components/ui/button";
import { ArrowRightIcon } from "lucide-react";

export const ContactHeroSection = (): JSX.Element => {
  return (
    <section className="w-full px-3 pt-4 sm:px-4 lg:px-6">
      <Card className="w-full overflow-hidden rounded-[40px] border-0 bg-sky-teal shadow-none">
        <CardContent className="p-0">
          <div className="flex min-h-[380px] flex-col items-center justify-center px-6 py-16 sm:px-8 md:px-10 lg:px-14">
            <div className="text-center">
              <div className="mb-6 flex justify-center">
                <div className="text-4xl">👋</div>
              </div>
              <h1 className="mb-4 font-heading-heading-1 text-[length:var(--heading-heading-1-font-size)] font-[number:var(--heading-heading-1-font-weight)] leading-[1.15] tracking-[var(--heading-heading-1-letter-spacing)] text-[#065567] [font-style:var(--heading-heading-1-font-style)]">
                Contact Us
              </h1>
              <p className="mx-auto mb-8 max-w-[500px] font-heading-heading-5 text-[length:var(--heading-heading-5-font-size)] font-[number:var(--heading-heading-5-font-weight)] leading-[var(--heading-heading-5-line-height)] tracking-[var(--heading-heading-5-letter-spacing)] text-d-9d-9d-9 [font-style:var(--heading-heading-5-font-style)]">
                Any question or remarks?
                <br />
                Just write us a message!
              </p>
              <Button
                type="button"
                onClick={() => document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' })}
                className="h-auto rounded-full bg-primary-gold px-[30px] py-[14px] font-['Nunito',Helvetica] text-[17px] font-extrabold leading-[20.4px] text-white hover:bg-primary-gold/90"
              >
                <span>Choose Your Plan</span>
                <ArrowRightIcon className="h-[20px] w-[20px]" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
