import { useState } from "react";

import { profileImage } from "@/lib/portfolio-data";

// Shows /public/images/arnold-roy-profile.jpg; falls back to a monogram if the file is missing.
export function Portrait() {
  const [missing, setMissing] = useState(false);
  return (
    <div className="portrait-frame">
      {missing ? (
        <div className="portrait-placeholder">
          <strong aria-hidden="true">AR</strong>
        </div>
      ) : (
        <img
          src={profileImage}
          alt="Portrait of Arnold Roy"
          width={1000}
          height={1000}
          onError={() => setMissing(true)}
        />
      )}
    </div>
  );
}
