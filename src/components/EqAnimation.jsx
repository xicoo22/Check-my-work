const EqAnimation = ({ className = '' }) => (
  <div className={`flex items-end gap-[2px] h-4 ${className}`} aria-label="Now playing" role="img">
    <span className="eq-bar" />
    <span className="eq-bar eq-bar--2" />
    <span className="eq-bar eq-bar--3" />
  </div>
);

export default EqAnimation;
