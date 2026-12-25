import { Card, CardAction } from "~/common/components/ui/card";
import { CardContent } from "~/common/components/ui/card";
import { CardFooter } from "~/common/components/ui/card";
import { CardHeader } from "~/common/components/ui/card";
import { CardTitle } from "~/common/components/ui/card";
import { MagicCard } from "~/common/components/ui/magic-card";
import { motion } from "framer-motion";
import MoveLink from "~/common/components/ui/move-link";
import { cn } from "~/lib/utils";

interface SideProjectCardProps {
  title: string;
  links: { to: string; text: string }[];
  period: string;
  imageUrl: string;
  details: { label: string; value: string }[];
  featured?: boolean;
}

export default function SideProjectCard({
  title,
  links,
  period,
  imageUrl,
  details,
  featured = false,
}: SideProjectCardProps) {
  return (
    <MagicCard
      className="h-full flex-1 hover:translate-y-[-10px] hover:shadow-lg transition-all duration-300"
      gradientFrom="var(--accent)"
      gradientTo="var(--accent)"
      gradientColor="var(--accent)"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.3 }}
        className="h-full"
      >
        <Card
          className={cn(
            "relative h-full",
            featured && "md:flex-row md:items-stretch md:gap-2"
          )}
        >
          <div
            className={cn(
              "flex justify-center items-center",
              featured && "md:w-1/2 md:shrink-0"
            )}
          >
            <img src={imageUrl} alt="" />
          </div>
          <div
            className={cn(
              "flex flex-col gap-6 flex-1",
              featured && "md:justify-center md:py-6"
            )}
          >
          <CardHeader>
            <CardTitle className="text-xl font-bold">{title}</CardTitle>
            <CardAction className="font-medium">{period}</CardAction>
          </CardHeader>
          <CardContent>
            <div className="px-5 min-h-[120px]">
              <ul>
                {details.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex gap-2 mt-1 text-base md:text-lg"
                  >
                    <p className="font-semibold">{item.label}</p>
                    <div>|</div>
                    <p>{item.value}</p>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
          {links && links.length > 0 && (
            <CardFooter className={cn("flex gap-2 flex-wrap", featured && "md:mt-0")}>
              {links.map((l, idx) => (
                <MoveLink
                  key={idx}
                  to={l.to}
                  text={l.text}
                  eventParams={{ project_title: title, button_label: l.text }}
                />
              ))}
            </CardFooter>
          )}
          </div>
        </Card>
      </motion.div>
    </MagicCard>
  );
}
