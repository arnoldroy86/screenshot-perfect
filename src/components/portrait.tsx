import { useState } from "react";

import { profileImage } from "@/lib/portfolio-data";

// Shows /public/images/arnold-roy-profile.png when it exists, otherwise a neutral placeholder.
export function Portrait() {
  const [missing, setMissing] = useState(false);
  return (
    <div className="portrait-frame">
      {missing ? (
        <div className="portrait-placeholder">
          <div>
            <strong aria-hidden="true">AR</strong>
            Portrait placeholder. Add a photo at {profileImage} to replace this.
          </div>
        </div>
      ) : (
        <img src={profileImage} alt="Portrait of Arnold Roy" onError={() => setMissing(true)} />
      )}
      <div className="portrait-badge">
        <div className="text-sm font-semibold">Turning business processes into AI systems.</div>
      </div>
    </div>
  );
}
