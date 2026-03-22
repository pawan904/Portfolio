import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function CertificateArray({ items }) {
  return (
    <div className="certificate-array mt-12">
      {items.map((item, index) => {
        const itemTitle = typeof item === 'object' ? item.title : item;
        const itemLink = typeof item === 'object' ? item.link : null;
        const [issuer, title] = itemTitle.split(": ");

        const content = (
          <>
            <div className="certificate-index">cert[{index}]</div>
            <div className="certificate-body mt-4">
              <p className="text-xs uppercase tracking-[0.26em] text-[#7A0C0C]">{issuer}</p>
              <div className="mt-3 flex items-start justify-between gap-4">
                <p className="text-sm leading-6 text-[#EAEAEA]/76">{title ?? issuer}</p>
                {itemLink && (
                  <div className="mt-1 flex shrink-0 items-center gap-1.5 text-[0.68rem] font-medium tracking-wider text-[#EAEAEA]/30 transition-colors group-hover:text-[#7A0C0C]">
                    VIEW <ArrowUpRight className="h-3 w-3" />
                  </div>
                )}
              </div>
            </div>
          </>
        );

        if (itemLink) {
          return (
            <motion.a
              href={itemLink}
              target="_blank"
              rel="noreferrer"
              key={itemTitle}
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="certificate-cell block hover:border-[#7A0C0C]/40 transition-colors group"
            >
              {content}
            </motion.a>
          );
        }

        return (
          <motion.div
            key={itemTitle}
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: index * 0.06 }}
            className="certificate-cell"
          >
            {content}
          </motion.div>
        );
      })}
    </div>
  );
}
