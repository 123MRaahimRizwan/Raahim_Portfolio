
import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";

const CertificationCard = ({
  title,
  issuer,
  date,
  image,
  description,
  certificateLink,
  index = 0,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.08, 0.4),
        ease: "easeOut",
      }}
      whileHover={{ y: -5 }}
      className="
        group relative flex h-full min-w-0
        flex-col overflow-hidden
        border border-[#503126]
        bg-[#1C100C]
        font-poppins
        transition-all duration-500
        hover:border-[#A20C0E]/70
        hover:shadow-[0_18px_45px_rgba(162,12,14,0.14)]
      "
    >
      {/* TOP ACCENT */}
      <div
        className="
          absolute left-0 top-0 z-20
          h-[2px] w-0
          bg-gradient-to-r
          from-[#A20C0E] via-[#E45B32] to-[#E5A34B]
          transition-all duration-500
          group-hover:w-full
        "
      />

      {/* CERTIFICATE IMAGE */}
      <div className="
        relative aspect-[16/9] w-full
        overflow-hidden bg-[#110907]
      ">
        {image ? (
          <img
            src={image}
            alt={`${title} certificate`}
            loading="lazy"
            className="
              h-full w-full object-cover
              transition-transform duration-700
              group-hover:scale-[1.04]
            "
          />
        ) : (
          <div className="
            flex h-full w-full items-center
            justify-center
            bg-gradient-to-br
            from-[#28130F] via-[#1C100C] to-[#110907]
          ">
            <Award
              size={38}
              strokeWidth={1}
              className="text-[#A20C0E]/70"
            />
          </div>
        )}

        {/* IMAGE OVERLAY */}
        <div className="
          absolute inset-0
          bg-gradient-to-t
          from-[#110907]/95
          via-[#110907]/15
          to-transparent
        " />

        {/* IMAGE LABEL */}
        <div className="
          absolute bottom-3 left-3
          flex items-center gap-2
          sm:bottom-4 sm:left-4
        ">
          <Award size={14} className="text-[#E45B32]" />

          <span className="
            text-[9px] font-semibold
            uppercase tracking-[0.17em]
            text-[#E5D9C7]
            sm:text-[10px]
          ">
            Certificate
          </span>
        </div>

        {/* DECORATIVE CORNER */}
        <div className="
          absolute right-3 top-3
          border border-white/10
          bg-[#110907]/50 px-2 py-1
          text-[8px] uppercase
          tracking-[0.15em] text-[#D4BDA9]
          backdrop-blur-sm
        ">
          Verified Achievement
        </div>
      </div>

      {/* CARD CONTENT */}
      <div className="
        relative flex flex-1 flex-col
        p-4 sm:p-5 lg:p-6
      ">

        {/* ISSUER AND DATE */}
        <div className="
          mb-4 flex flex-wrap
          items-center justify-between gap-2
        ">
          <div className="
            inline-flex min-w-0 max-w-full
            items-center gap-2
            border border-[#A20C0E]/30
            bg-[#A20C0E]/10
            px-2.5 py-1.5
            text-[10px] font-medium
            tracking-wide text-[#D9A69A]
            sm:text-[11px]
          ">
            <Award
              size={13}
              className="shrink-0 text-[#E45B32]"
            />

            <span className="min-w-0 truncate">
              {issuer}
            </span>
          </div>

          <span className="
            text-[10px] font-medium
            tracking-wider text-[#A18F79]
            sm:text-[11px]
          ">
            {date}
          </span>
        </div>

        {/* TITLE */}
        <h3 className="
          mb-3 break-words
          text-base font-bold
          leading-snug tracking-tight
          text-[#E5D9C7]
          transition-colors duration-300
          group-hover:text-white
          sm:text-lg lg:text-xl
        ">
          {title}
        </h3>

        {/* DESCRIPTION */}
        <p className="
          mb-6 text-xs
          leading-6 text-[#A18F79]
          sm:text-sm sm:leading-7
        ">
          {description}
        </p>

        {/* CERTIFICATE LINK */}
        <div className="
          mt-auto border-t border-[#503126]/80
          pt-4
        ">
          <motion.a
            href={certificateLink}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ x: 3 }}
            className="
              inline-flex items-center gap-2
              border-b border-[#A20C0E]/50
              pb-1
              text-[11px] font-semibold
              tracking-wide text-[#E45B32]
              transition-colors duration-300
              hover:border-[#E45B32]
              hover:text-[#E5D9C7]
              sm:text-xs
            "
          >
            View Certificate

            <ExternalLink
              size={13}
              className="
                transition-transform duration-300
                group-hover:translate-x-0.5
                group-hover:-translate-y-0.5
              "
            />
          </motion.a>
        </div>
      </div>

      {/* BOTTOM HOVER ACCENT */}
      <div className="
        absolute bottom-0 left-0
        h-[2px] w-0
        bg-gradient-to-r
        from-[#A20C0E] to-[#E5A34B]
        transition-all duration-500
        group-hover:w-full
      " />
    </motion.div>
  );
};

export default CertificationCard;
