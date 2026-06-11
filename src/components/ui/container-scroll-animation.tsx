"use client";
import React, { useRef } from "react";
import { useScroll, useTransform, motion, MotionValue } from "framer-motion";

export const ContainerScroll = ({
  titleComponent,
  children,
}: {
  titleComponent: string | React.ReactNode;
  children: React.ReactNode;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
  });
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  const scaleDimensions = () => {
    return isMobile ? [0.7, 0.9] : [1.05, 1];
  };

  const rotate = useTransform(scrollYProgress, [0, 1], [20, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], scaleDimensions());
  const translate = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <div
      className="h-[60rem] md:h-[80rem] flex items-center justify-center relative p-2 md:p-20"
      ref={containerRef}
    >
      <div
        className="py-10 md:py-40 w-full relative"
        style={{
          perspective: "1000px",
        }}
      >
        <Header translate={translate} titleComponent={titleComponent} />
        <Card rotate={rotate} translate={translate} scale={scale}>
          {children}
        </Card>
      </div>
    </div>
  );
};

export const Header = ({ translate, titleComponent }: any) => {
  return (
    <motion.div
      style={{
        translateY: translate,
      }}
      className="div max-w-5xl mx-auto text-center"
    >
      {titleComponent}
    </motion.div>
  );
};

export const Card = ({
  rotate,
  scale,
  children,
}: {
  rotate: MotionValue<number>;
  scale: MotionValue<number>;
  translate: MotionValue<number>;
  children: React.ReactNode;
}) => {
  return (
    <motion.div
      style={{
        rotateX: rotate,
        scale,
        /* Outer ambient soft slate shadows + bevel edge highlights for a minimal matte platinum neumorphism */
        boxShadow:
          "0 45px 85px rgba(15, 23, 42, 0.08), " +  // minimal dark slate/indigo shadow
          "0 15px 35px rgba(148, 163, 184, 0.06), " +
          "inset 0 2.5px 3px rgba(255, 255, 255, 0.95), " + // bright specular peak
          "inset 0 -2.5px 3px rgba(100, 116, 139, 0.15), " + // soft slate recess shadows
          "inset 2px 0 0 rgba(255, 255, 255, 0.70), " +
          "inset -2px 0 0 rgba(100, 116, 139, 0.08)",
        background:
          "linear-gradient(145deg, #ffffff 0%, #e2e4e7 40%, #c8cbd0 80%, #f4f5f7 100%)",
      }}
      className="max-w-5xl -mt-12 mx-auto h-[30rem] md:h-[40rem] w-full rounded-[36px] p-[6px] md:p-[10px]"
    >
      {/* Bezel body — brushed minimal titanium/platinum with custom bevel shaders */}
      <div
        className="h-full w-full rounded-[30px] p-3 md:p-5 relative"
        style={{
          background:
            "linear-gradient(135deg, #ffffff 0%, #f1f3f5 35%, #dbe0e5 65%, #fdfdfe 100%)",
          boxShadow:
            "inset 0 4px 10px rgba(255, 255, 255, 0.90), " +
            "inset 0 -6px 14px rgba(100, 116, 139, 0.10), " +
            "inset 4px 0 10px rgba(255, 255, 255, 0.70), " +
            "inset -4px 0 10px rgba(100, 116, 139, 0.05)",
        }}
      >
        {/* Corner screw dots — polished minimal steel rivet detail */}
        {(
          ["top-2.5 left-2.5", "top-2.5 right-2.5", "bottom-2.5 left-2.5", "bottom-2.5 right-2.5"] as const
        ).map((pos) => (
          <span
            key={pos}
            className={`absolute ${pos} w-[7px] h-[7px] rounded-full`}
            style={{
              background:
                "radial-gradient(circle at 35% 35%, #ffffff 0%, #a1a1a1 40%, #525252 80%, #262626 100%)",
              boxShadow:
                "inset 0 1px 2px rgba(255,255,255,0.70), 0 1px 3px rgba(0,0,0,0.20)",
            }}
          />
        ))}

        {/* Recessed screen liner ring */}
        <div
          className="h-full w-full rounded-[22px] overflow-hidden"
          style={{
            boxShadow:
              "inset 0 4px 10px rgba(0, 0, 0, 0.85), " +
              "inset 0 -2px 6px rgba(255, 255, 255, 0.15), " +
              "0 1px 1px rgba(255, 255, 255, 0.80)",
            background: "#1a1a1a",
          }}
        >
          {/* Screen surface */}
          <div className="h-full w-full overflow-hidden rounded-[20px] bg-[#0d0d0d]">
            {children}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
