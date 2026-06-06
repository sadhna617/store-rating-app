import './StarRating.css';

const StarRating = ({ value, onChange, readOnly = false, size = 'md' }) => {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className={`star-rating ${size} ${readOnly ? 'readonly' : 'interactive'}`} role="group" aria-label="Star rating">
      {stars.map((star) => (
        <button
          key={star}
          type="button"
          disabled={readOnly}
          onClick={() => !readOnly && onChange && onChange(star)}
          className={`star ${star <= (value || 0) ? 'filled' : 'empty'}`}
          aria-label={`${star} star${star !== 1 ? 's' : ''}`}
        >
          ★
        </button>
      ))}
      {value > 0 && <span className="rating-value">{Number(value).toFixed(1)}</span>}
    </div>
  );
};

export default StarRating;
