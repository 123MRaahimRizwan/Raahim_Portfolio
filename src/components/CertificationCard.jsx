import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";

const CertificationCard = ({
  title,
  issuer,
  date,
  image,
  description,
  certificateLink,
  index,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: "easeOut",
      }}
      whileHover={{ y: -6 }}
      className="
        group
        relative
        overflow-hidden
        border
        border-[#503126]
        bg-[#1C100C]
        transition-all
        duration-500
        hover:border-[#A20C0E]/70
        hover:shadow-[0_18px_45px_rgba(162,12,14,0.14)]
        font-poppins
      "
    >
      {/* Subtle Crimson Accent */}
      <div
        className="
          absolute
          top-0
          left-0
          h-[2px]
          w-0
          bg-[#A20C0E]
          transition-all
          duration-500
          group-hover:w-full
          z-20
        "
      />

      {/* Certificate Image */}
      <div className="relative h-56 overflow-hidden bg-[#110907]">
        <img
          src={image}
          alt={`${title} certificate`}
          loading="lazy"
          className="
            h-full
            w-full
            object-cover
            transition-transform
            duration-700
            group-hover:scale-[1.04]
          "
        />

        <div className="
          absolute
          inset-0
          bg-gradient-to-t
          from-[#110907]
          via-[#110907]/10
          to-transparent
        " />

        {/* Image Label */}
        <div className="
          absolute
          bottom-4
          left-5
          flex
          items-center
          gap-2
          text-xs
          font-semibold
          uppercase
          tracking-[0.2em]
          text-[#E5D9C7]
        ">
          <Award size={14} className="text-[#D21B17]" />
          Certificate
        </div>
      </div>

      {/* Card Content */}
      <div className="relative p-6 sm:p-7">

        {/* Issuer and Date */}
        <div className="mb-5 flex items-center justify-between gap-3">
          <div className="
            inline-flex
            max-w-[75%]
            items-center
            gap-2
            border
            border-[#A20C0E]/30
            bg-[#A20C0E]/10
            px-3
            py-2
            text-xs
            font-medium
            tracking-wide
            text-[#D9A69A]
          ">
            <Award size={14} className="shrink-0 text-[#D21B17]" />
            <span className="truncate">{issuer}</span>
          </div>

          <span className="
            shrink-0
            text-xs
            font-medium
            tracking-wider
            text-[#A18F79]
          ">
            {date}
          </span>
        </div>

        {/* Title */}
        <h3 className="
          mb-4
          text-xl
          font-bold
          leading-snug
          text-[#E5D9C7]
          transition-colors
          duration-300
          group-hover:text-white
          sm:text-2xl
        ">
          {title}
        </h3>

        {/* Description */}
        <p className="
          mb-7
          text-sm
          leading-7
          text-[#A18F79]
        ">
          {description}
        </p>

        {/* Certificate Link */}
        <motion.a
          href={certificateLink}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ x: 4 }}
          className="
            inline-flex
            items-center
            gap-2
            border-b
            border-[#A20C0E]/50
            pb-1
            text-sm
            font-semibold
            tracking-wide
            text-[#D21B17]
            transition-colors
            duration-300
            hover:border-[#D21B17]
            hover:text-[#E5D9C7]
          "
        >
          View Certificate
          <ExternalLink
            size={15}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </motion.a>
      </div>
    </motion.div>
  );
};

export default CertificationCard;
