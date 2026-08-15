import { galleryItems } from "../../data/services.js";
import sampleImg1 from "../../assets/SampleWork_img_1.jpg";
import sampleImg2 from "../../assets/SampleWork_img_2.jpg";
import sampleImg3 from "../../assets/SampleWork_img_3.jpg";
import sampleImg4 from "../../assets/SampleWork_img_4.jpg";
import "./Gallery.css";

const sampleImages = [sampleImg1, sampleImg2, sampleImg3, sampleImg4];

export default function Gallery() {
  return (
    <section id="gallery" className="section gallery section--tight">
      <h2 className="section-heading gallery__heading">Sample Work</h2>
      <p className="section-subtext gallery__subtext">
        A few of the deliverables produced for recent tooling projects.
      </p>

      <div className="gallery__grid">
        {galleryItems.map((item, index) => (
          <figure key={item.title} className="gallery__item">
            <img src={sampleImages[index]} alt={item.title} className="gallery__thumb" />
            <figcaption>
              <p className="gallery__item-title">{item.title}</p>
              <p className="gallery__item-category">{item.category}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
