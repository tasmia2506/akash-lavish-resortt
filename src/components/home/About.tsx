import Link from "next/link";
import Icon from "@/components/ui/Icon";
import Photo from "@/components/ui/Photo";
import Reveal from "@/components/ui/Reveal";

export default function About() {
  return (
    <>
      <section className="about" id="about">
        <div className="wrap about-grid">
          <Reveal className="about-photo">
            <Photo id="about-bloom" sizes="(max-width: 899px) 100vw, 620px" parallax />
          </Reveal>
          <Reveal className="about-text">
            <h2>About us</h2>
            <p className="about-lead">A green property that ends at the water.</p>
            <p>
              Akash Lavish Resort is a forest property with a lake view in Channapatna, the town
              known for its lacquered wooden toys, between Bengaluru and Mysuru.
            </p>
            <p>
              Coconut palms stand over mango trees, red earth paths run between them and stone steps
              climb the thicker parts. Come for a day on the ropes and in the pool, or stay and keep
              the sunset to yourself.
            </p>
            <Link href="/about" className="btn btn-solid" prefetch={false}>
              Read about the place
              <Icon name="right" size={17} />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
