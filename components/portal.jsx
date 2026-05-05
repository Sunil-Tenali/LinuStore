import ReactDOM from 'react-dom';

/**
 * Portal component for rendering content outside the DOM hierarchy
 * Used for modals and overlays to escape parent CSS constraints
 * @param {Object} props
 * @param {Function} props.handleClosePortal - Callback function when portal backdrop is clicked
 * @param {ReactNode} props.children - Content to render in the portal
 */
export default function Portal(props) {
  const { handleClosePortal, children } = props;

  return ReactDOM.createPortal(
    <div className="portal-container">
      <div onClick={handleClosePortal} className="portal-underlay" />
      {children}
    </div>,
    document.getElementById('portal')
  );
}