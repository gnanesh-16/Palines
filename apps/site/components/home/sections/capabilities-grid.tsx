import { CAPABILITIES } from "../palines-data";
import { CapabilityGlyph } from "../palines-icons";

export const CapabilitiesGrid = () => (
  <div className="caps">
    <h3 className="caps-h">Everything Palines can handle.</h3>
    <div className="capl">
      {CAPABILITIES.map((item) => (
        <div className="capi" key={item.label}>
          <CapabilityGlyph id={item.id} />
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  </div>
);
