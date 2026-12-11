import Photo from "@/components/ui/Photo";
import Tilt from "@/components/ui/Tilt";
import type { Activity } from "@/data/activities";

export default function ActivityCard({
  activity,
  onBook,
}: {
  activity: Activity;
  onBook: () => void;
}) {
  return (
    <Tilt className="act">
      <article className="act-card">
        <Photo id={activity.image} sizes="(max-width: 700px) 80vw, 320px" />
        <div className="act-text">
          <span className="act-tag">{activity.addon ? "Add-on" : "Included"}</span>
          <h3>{activity.name}</h3>
          <p>{activity.line}</p>
          <button type="button" className={activity.addon ? "btn btn-light" : "btn book-now"} onClick={onBook}>
            {activity.addon ? "Add to cart" : "Book now"}
            <span className="visually-hidden"> {activity.name}</span>
            {!activity.addon && (
              <span className="book-arrow" aria-hidden="true">
                &rarr;
              </span>
            )}
          </button>
        </div>
      </article>
    </Tilt>
  );
}
