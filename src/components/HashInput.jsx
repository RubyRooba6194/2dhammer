import React from "react";

const HashInput = ({ hash, setHash }) => (
  <div className="">
    <label className="block mb-2 text-lg font-semibold">
      Enter Hash (without 0x):
    </label>
    <input
      type="text"
      value={hash}
      onChange={(e) => setHash(e.target.value.replace(/[^0-9a-fA-F]/g, ""))}
      maxLength={64}
      placeholder="e.g. 17bf469fabe8892a5e92ad4238cca3a62eeb16c4c94d6e7dcb14c8e804ec0188"
      spellCheck="false"
      autoComplete="off"
      className="bg-neutral-900 border border-neutral-700 rounded px-3 py-2 w-full text-lg font-mono"
    />
  </div>
);

export default HashInput;
