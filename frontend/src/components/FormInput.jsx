import './FormInput.css';

const FormInput = ({ label, error, type = 'text', required, ...props }) => {
  return (
    <div className="form-group">
      {label && (
        <label className="form-label">
          {label} {required && <span className="required">*</span>}
        </label>
      )}
      {type === 'textarea' ? (
        <textarea className={`form-control ${error ? 'error' : ''}`} {...props} />
      ) : (
        <input type={type} className={`form-control ${error ? 'error' : ''}`} {...props} />
      )}
      {error && <p className="form-error">{error}</p>}
    </div>
  );
};

export default FormInput;
