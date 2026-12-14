import { memo } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { getCdnImageSrcSet, getCdnImageUrl } from '@salla.sa/twilight-theme-engine/utils/cdn-image';
import { blockLinkUrl } from '../../lib/blockLink';

/**
 * Care routine (روتين العناية): the Lavira theme's own home block, declared in
 * twilight.json as `home.nada-hero` and registered in app/router.tsx.
 * Styling: app/styles/06-theme/_nada.scss.
 */

/** One item of the block's `highlights` collection (twilight.json `highlights.*`). */
export interface HeroHighlight {
  title?: string;
  text?: string;
  url?: string;
  url__type?: string;
}

export interface NadaHeroData {
  image?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  button_text?: string;
  /** twilight.json `url`: where the button goes. */
  url?: string;
  url__type?: string;
  badge?: string;
  highlights?: HeroHighlight[];
  position?: number;
  [key: string]: unknown;
}

export interface NadaHeroProps {
  data: NadaHeroData;
}

/** CDN widths for the block's photo, so the browser never downloads the original upload. */
const WIDTHS = [480, 640, 828, 1080, 1280] as const;

const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '');

export const NadaHero = memo(function NadaHero({ data }: NadaHeroProps) {
  const title = text(data.title);
  const image = text(data.image);
  if (!title && !image) return null;

  const href = blockLinkUrl(data);
  const buttonText = text(data.button_text);
  const concerns = (data.highlights ?? []).filter((item) => text(item.title)).slice(0, 4);
  const eager = !data.position;

  return (
    <div className="container">
      <div className="nada-hero">
        <div className="nada-hero__text">
          {text(data.eyebrow) && <p className="nada-hero__eyebrow">{text(data.eyebrow)}</p>}
          {title && <h2 className="nada-hero__title">{title}</h2>}
          {text(data.description) && <p className="nada-hero__desc">{text(data.description)}</p>}
          {concerns.length > 0 && (
            <div className="nada-hero__concerns">
              {concerns.map((item, index) => {
                const to = blockLinkUrl(item);
                return to ? (
                  <Link key={index} to={to} className="nada-hero__pill">
                    {text(item.title)}
                  </Link>
                ) : (
                  <span key={index} className="nada-hero__pill">
                    {text(item.title)}
                  </span>
                );
              })}
            </div>
          )}
          {href && buttonText && (
            <Link to={href} className="theme-btn">
              {buttonText}
            </Link>
          )}
        </div>
        {image && (
          <div className="nada-hero__media">
            <img
              src={getCdnImageUrl(image, { width: 828 }) ?? image}
              srcSet={getCdnImageSrcSet(image, WIDTHS)}
              sizes="(min-width: 1024px) 40vw, 85vw"
              width="640"
              height="720"
              alt={title}
              loading={eager ? 'eager' : 'lazy'}
              decoding={eager ? 'sync' : 'async'}
            />
            {text(data.badge) && <span className="nada-hero__badge">{text(data.badge)}</span>}
          </div>
        )}
      </div>
    </div>
  );
});
