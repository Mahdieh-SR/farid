import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ContactForm } from "@/components/ContactForm";
import { Effects } from "@/components/Effects";
import { prisma } from "@/lib/db";

// صفحه اصلی هر بار نظرها و مقاله‌های منتشرشده را از دیتابیس می‌خواند.
export const dynamic = "force-dynamic";

const Person = ({ fill, vb = "0 0 220 260" }: { fill: string; vb?: string }) => (
  <svg viewBox={vb} aria-hidden="true">
    <circle cx="110" cy={vb === "0 0 220 260" ? 86 : 80} r={vb === "0 0 220 260" ? 50 : 48} fill={fill} />
    <path d={vb === "0 0 220 260" ? "M0 260c0-76 50-112 110-112s110 36 110 112z" : "M0 220c0-70 50-100 110-100s110 30 110 100z"} fill={fill} />
  </svg>
);
const Play = () => (
  <span className="pl"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg></span>
);

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Home");
  const s = await getTranslations("Shell");
  const rich = (k: string) => t.rich(k, { b: (c) => <b>{c}</b> });
  const marquee = t.raw("marquee") as string[];
  const loop = [...marquee, ...marquee];

  let testimonials: { id: string; name: string; business: string | null; quote: string }[] = [];
  let articles: { id: string; slug: string; title: string; createdAt: Date }[] = [];
  try {
    [testimonials, articles] = await Promise.all([
      prisma.testimonial.findMany({ where: { published: true }, orderBy: { id: "desc" }, take: 3 }),
      prisma.article.findMany({ where: { published: true }, orderBy: { createdAt: "desc" }, take: 3 }),
    ]);
  } catch {
    // اگر دیتابیس در دسترس نبود، متن‌های نمونه نمایش داده می‌شود
  }

  return (
    <>
      <Effects />
      <header className="hd"><div className="w"><a className="lg en" href="#"><span>FARID</span> <i>KOUPAEI</i></a>
        <nav className="nv"><a href="#about">{t("nav.about")}</a><a href="#academy">{t("nav.academy")}</a><a href="#services">{t("nav.services")}</a><a href="#media">{t("nav.media")}</a><a href="#results">{t("nav.results")}</a><a href="#contact">{t("nav.contact")}</a></nav>
        <div style={{ display: "flex", gap: 10 }}><Link className="btn bo sm" href="/login">{t("nav.login")}</Link><a className="btn bm sm" href="#contact">{t("nav.start")}</a></div><div className="pg" id="pg"></div></div></header>

      <main>
        <section className="hero"><div className="big en" aria-hidden="true">FARID<br />KOUPAEI</div>
          <div className="w hg">
            <div className="ht"><div className="en">SALES · MARKETING · PERSONAL BRAND</div>
              <h1>{t("hero.l1")}<br />{t("hero.l2")}<br /><b>{t("hero.l3")}</b></h1>
              <p>{t("hero.text")}</p>
              <div className="ac"><a className="btn bm" href="#academy">{t("hero.btnCourses")}</a><a className="btn bo" href="#contact">{t("hero.btnStart")}</a></div></div>
            <div className="pt"><small>{t("hero.photo")}</small><Person fill="#121212" />
              <div className="bd a en">169K<span>Instagram</span></div><div className="bd b en">2<span>Countries</span></div></div>
          </div></section>
        <div className="mq" aria-hidden="true"><div>{[...loop, ...loop].map((w, i) => <span key={i}>{w}<span>✦</span></span>)}</div></div>

        <div className="w"><div className="st">
          <div className="rv"><strong className="cnt" data-to="169" data-suf="K">۱۶۹K</strong><span>{t("stats.followers")}</span></div>
          <div className="rv"><strong className="cnt" data-to="87" data-suf="+">۸۷+</strong><span>{t("stats.posts")}</span></div>
          <div className="rv"><strong className="cnt" data-to="2" data-suf="">۲</strong><span>{t("stats.countries")}</span></div>
          <div className="rv"><strong>SSS</strong><span>{t("stats.method")}</span></div></div></div>

        <section className="sec" id="about"><div className="w ab">
          <div className="ph rv"><small>{t("about.photo")}</small><Person fill="#3a3a3a" vb="0 0 220 220" /></div>
          <div><div className="k rv">{t("about.kicker")}</div>
            <blockquote className="rv">{t("about.quote")}</blockquote>
            <p className="rv">{t("about.body")}</p>
            <div className="tl rv">{(["t1", "t2", "t3"] as const).map((k) => (<div key={k}><b>{t(`about.${k}b`)}</b><span>{t(`about.${k}`)}</span></div>))}</div>
            <p className="nt rv" style={{ marginTop: 10 }}>{t("about.note")}</p></div>
        </div></section>

        <section className="sec ac2" id="academy"><div className="w">
          <div className="k rv">{t("academy.kicker")}</div><h2 className="h2 rv">{rich("academy.title")}</h2>
          <p className="sub rv">{t("academy.sub")}</p>
          <div className="cg">{(["c1", "c2", "c3"] as const).map((k, i) => (
            <article className="cd rv" key={k}><span className="no en">0{i + 1}</span><h3>{t(`academy.${k}.title`)}</h3><p>{t(`academy.${k}.text`)}</p>
              <div className="pr"><span>{t("academy.price")} <small>{t("academy.sample")}</small></span><Link className="btn bm sm" href="/courses">{t("academy.buy")}</Link></div></article>))}
          </div></div></section>

        <section className="sec" id="services"><div className="w">
          <div className="k rv">{t("services.kicker")}</div><h2 className="h2 rv">{rich("services.title")}</h2>
          {(["s1", "s2", "s3"] as const).map((k, i) => (
            <div className="sv rv" key={k}><div className="im"><i className="en">0{i + 1}</i></div><div><h3>{t(`services.${k}.title`)}</h3><p>{t(`services.${k}.text`)}</p><a className="btn bo" href="#contact">{t(`services.${k}.cta`)}</a></div></div>))}
        </div></section>

        <section className="sec ac2" id="media"><div className="w">
          <div className="k rv">{t("media.kicker")}</div><h2 className="h2 rv">{rich("media.title")}</h2>
          <div className="md">{(["r1", "r2", "r3"] as const).map((k) => (
            <a className="vc rv" href="#" key={k}><Play /><small className="en">INSTAGRAM</small><h3>{t(`media.${k}`)}</h3></a>))}</div>
          <div className="ar">
            {articles.length > 0 ? articles.map((x) => (
              <Link className="rv" key={x.id} href={`/articles/${x.slug}`}><small>{t("media.article")} · {x.createdAt.toLocaleDateString("fa-IR")}</small><h3>{x.title}</h3></Link>
            )) : (<>{(["p1", "p2", "p3"] as const).map((k) => (<a className="rv" href="#" key={k}><small>{t(`media.${k}k`)}</small><h3>{t(`media.${k}`)}</h3></a>))}</>)}
          </div>
          {articles.length > 0 && <p style={{ marginTop: 20 }}><Link href="/articles" style={{ color: "var(--m)", fontWeight: 700 }}>{t("media.allArticles")}</Link></p>}
        </div></section>

        <section className="sec" id="results"><div className="w">
          <div className="k rv">{t("results.kicker")}</div><h2 className="h2 rv">{rich("results.title")}</h2>
          <div className="rg">
            {testimonials.length > 0 ? testimonials.map((x) => (
              <figure className="rv" key={x.id}><q>{x.quote}</q><figcaption><i></i><span><b>{x.name}</b>{x.business}</span></figcaption></figure>
            )) : (<>{(["q1", "q2", "q3"] as const).map((k) => (
              <figure className="rv" key={k}><q>{t(`results.${k}`)}</q><figcaption><i></i><span><b>{t("results.name")}</b>{t("results.business")} · <span className="nt">{t("results.sample")}</span></span></figcaption></figure>))}</>)}
          </div></div></section>

        <section className="sec ac2" id="contact"><div className="w ct">
          <div><div className="k rv">{t("contact.kicker")}</div><h2 className="h2 rv">{rich("contact.title")}</h2><p className="sub rv">{t("contact.sub")}</p>
            <div className="ln rv"><a href="#"><span>{t("contact.instagram")}</span><span className="en">@faridkoupaei</span></a><a href="#"><span>{t("contact.telegram")}</span><span className="en">t.me/faridkoupaei</span></a></div></div>
          <ContactForm />
        </div></section>
      </main>
      <footer><div className="w"><span className="en">© FARID KOUPAEI</span><span>{s("tagline")}</span></div></footer>
    </>
  );
}
