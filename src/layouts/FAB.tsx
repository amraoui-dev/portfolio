import { useNavigate } from "react-router";

const FAB = () => {
  const navigate = useNavigate();
  return (
    <div className="fab fab-flower">
      {/* a focusable div with tabIndex is necessary to work on all browsers. role="button" is necessary for accessibility */}
      <div
        tabIndex={0}
        role="button"
        className="btn btn-lg btn-circle border-none overflow-hidden"
      >
        <img src="/main_pfp.jpg" alt="main pfp" className="h-15" />
      </div>

      {/* buttons that show up when FAB is open */}
      <button
        onClick={() => navigate("/mio")}
        className="btn btn-lg btn-circle border-none overflow-hidden"
      >
        <img src="/mio_pfp.jpg" alt="mio pfp" className="h-15" />
      </button>
      <button
        onClick={() => navigate("/mugi")}
        className="btn btn-lg btn-circle border-none overflow-hidden"
      >
        <img src="/mugi_pfp.jpg" alt="mugi pfp" className="h-15" />
      </button>
      <button
        onClick={() => navigate("/yui")}
        className="btn btn-lg btn-circle border-none overflow-hidden"
      >
        <img src="/yui_pfp.jpg" alt="yui pfp" className="h-15" />
      </button>
    </div>
  );
};
export default FAB;
