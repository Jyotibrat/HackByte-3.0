import { Link } from 'react-router-dom';

export default function FlanoraV2Section({
  index, section, preview, disabled, bgImage, frontImage, isActive, onClick, onClose,
}) {
  const { title, content, detail, sample, caption } = section;
  const image = preview
    ? new URL(`../../../assets/showcase/flanora-v2.1/${sample}.png`, import.meta.url).href
    : new URL(`../../../assets/showcase/flanora-v2/${sample}.png`, import.meta.url).href;
  const description = preview ? 'Placeholder from Flanora v1' : caption;
  return (
    <div className={`el ${isActive ? 's--active' : ''}`}>
      <div className="el__overflow">
        <div className="el__inner">
          <div className="el__bg" aria-hidden="true">
            <div className="el__bg-image-back" style={{ backgroundImage: `url(${bgImage})` }} />
            <div className="el__bg-image-front">
              <img src={frontImage} alt="" />
            </div>
          </div>
          <button className="v2-open" disabled={disabled} onClick={onClick}
            aria-label={`Open chapter ${index}: ${title}`} />
          <article className="el__content" inert={!isActive} aria-hidden={!isActive}>
            <div className="el__text">
              <small>Chapter 0{index} / 05</small>
              <h2>{title}</h2>
              <p>{content}</p>
              <p>{detail}</p>
              {section.hash === 'learn-more' && (
                <div className="v2-links">
                  <Link to={preview ? '/showcase/flanora-v2.1' : '/showcase/flanora-v2'}>
                    {preview ? 'Preview gallery' : 'View gallery'} →
                  </Link>
                  {preview ? <Link to="/models/flanora-v2">Explore v2 →</Link> : (
                    <a href="https://docs.flanora-ai.becore.space/models/flanora-v2/"
                      target="_blank" rel="noopener noreferrer">Documentation ↗</a>
                  )}
                </div>
              )}
            </div>
            <figure>
              <img src={isActive ? image : undefined} alt={isActive ? description : ''} />
              <figcaption>Fig. 0{index} / {description}</figcaption>
            </figure>
            <button className="el__close-btn" onClick={onClose}
              disabled={!isActive} aria-label="Close chapter" />
          </article>
        </div>
      </div>
      <div className="el__index" aria-hidden="true">
        <div className="el__index-back">{index}</div>
        <div className="el__index-front">
          <div className="el__index-overlay" data-index={index}>{index}</div>
        </div>
      </div>
    </div>
  );
}
