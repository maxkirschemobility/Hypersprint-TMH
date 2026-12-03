import { PARTNER_SHOP_HREF, SHOP } from '../../content/eyond-home-installateur';
import Icon from './Icon';

/** Partner-Shop als einzelne helle Karte mit Link nach außen. */
export default function Shop() {
  return (
    <section className="screen ins-shop" id="shop" aria-labelledby="ins-shop-titel">
      <div className="wrap">
        <div className="ins-shop-karte">
          <div>
            <p className="ins-kick">{SHOP.kicker}</p>
            <h2 className="h2" id="ins-shop-titel">
              {SHOP.titel}
            </h2>
            <p className="lead ins-lead">{SHOP.text}</p>
          </div>
          <a className="btn btn-ghost" href={PARTNER_SHOP_HREF} target="_blank" rel="noopener noreferrer">
            {SHOP.cta} <Icon name="pfeil" size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
