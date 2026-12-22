/**
 * Crisp engineering architecture diagrams tailored to each verified project's
 * real hardware, protocol, and software stack — avoiding fabricated screenshots.
 */
export function ProjectSchematic({ variant, title, large = false, detail = false }) {
  const heightClass = detail
    ? 'aspect-[16/9]'
    : large
      ? 'h-56 sm:h-64'
      : 'h-48 sm:h-52';

  return (
    <div
      className={`schematic-grid relative w-full overflow-hidden bg-subtle ${heightClass}`}
      aria-hidden="true"
    >
      <div className="project-plate-media flex h-full w-full items-center justify-center p-5 sm:p-7">
        <svg
          viewBox="0 0 480 270"
          className="h-full w-full max-w-[460px]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="presentation"
        >
          {renderDiagram(variant, title)}
        </svg>
      </div>
    </div>
  );
}

function NodeBox({ x, y, w, h, label, sub, accent = false, copper = false }) {
  const stroke = accent ? 'var(--accent)' : copper ? 'var(--copper)' : 'var(--border-strong)';
  const dot = accent ? 'var(--accent)' : copper ? 'var(--copper)' : 'var(--text-muted)';

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="8"
        fill="var(--bg-surface)"
        stroke={stroke}
        strokeWidth="1.25"
      />
      <circle cx={x + 14} cy={y + 16} r="3" fill={dot} />
      <text
        x={x + 24}
        y={y + 20}
        fill="var(--text-primary)"
        fontSize="11.5"
        fontWeight="500"
        fontFamily="Inter, system-ui, sans-serif"
      >
        {label}
      </text>
      {sub && (
        <text
          x={x + 14}
          y={y + 39}
          fill="var(--text-muted)"
          fontSize="10"
          fontFamily="JetBrains Mono, ui-monospace, monospace"
        >
          {sub}
        </text>
      )}
    </g>
  );
}

function BusLine({ d, accent = false, copper = false, dashed = false }) {
  return (
    <path
      d={d}
      stroke={accent ? 'var(--accent)' : copper ? 'var(--copper)' : 'var(--border-strong)'}
      strokeWidth="1.4"
      strokeDasharray={dashed ? '4 4' : undefined}
      strokeLinecap="round"
    />
  );
}

function PinLabel({ x, y, text }) {
  return (
    <text
      x={x}
      y={y}
      fill="var(--text-muted)"
      fontSize="9.5"
      fontFamily="JetBrains Mono, ui-monospace, monospace"
      textAnchor="middle"
    >
      {text}
    </text>
  );
}

function renderDiagram(variant) {
  switch (variant) {
    case 'lpg-rfid':
      return (
        <>
          <BusLine d="M132 95 H178 M132 175 H178 M298 135 H344" accent />
          <BusLine d="M155 95 V175" copper />
          <NodeBox x={24} y={68} w={108} h={54} label="RFID Tag" sub="2.7M Cylinders" copper />
          <NodeBox x={24} y={148} w={108} h={54} label="Refuel Sensor" sub="Edge Capture" />
          <NodeBox x={178} y={103} w={120} h={64} label="ESP32 Node" sub="MQTT Telemetry" accent />
          <NodeBox x={344} y={68} w={112} h={54} label="Firebase" sub="Realtime Sync" />
          <NodeBox x={344} y={148} w={112} h={54} label="React UI" sub="Fleet Monitor" accent />
          <BusLine d="M320 95 H344 M320 175 H344 M320 95 V175" />
          <PinLabel x={155} y={84} text="SPI" />
          <PinLabel x={321} y={84} text="MQTT" />
        </>
      );

    case 'lorawan-node':
      return (
        <>
          <BusLine d="M136 90 H182 M136 180 H182 M306 135 H356" accent />
          <BusLine d="M158 90 V180" copper />
          <circle cx="386" cy="92" r="24" stroke="var(--accent)" strokeOpacity="0.25" strokeWidth="1.2" />
          <circle cx="386" cy="92" r="14" stroke="var(--accent)" strokeOpacity="0.5" strokeWidth="1.2" />
          <circle cx="386" cy="92" r="4" fill="var(--accent)" />
          <NodeBox x={24} y={64} w={112} h={52} label="Web Config" sub="Threshold / Cal" accent />
          <NodeBox x={24} y={154} w={112} h={52} label="Sensor Bus" sub="Dynamic Select" copper />
          <NodeBox x={182} y={103} w={124} h={64} label="TTGO ESP32" sub="LoRaWAN Node" accent />
          <NodeBox x={344} y={148} w={112} h={54} label="LoRa Gateway" sub="Bushfire Mesh" copper />
          <BusLine d="M386 116 V148" dashed accent />
          <PinLabel x={386} y={56} text="Sub-GHz RF" />
        </>
      );

    case 'ros-delivery':
      return (
        <>
          <circle cx="96" cy="135" r="44" stroke="var(--accent)" strokeOpacity="0.22" strokeWidth="1.2" />
          <circle cx="96" cy="135" r="26" stroke="var(--accent)" strokeOpacity="0.4" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="96" y1="135" x2="128" y2="108" stroke="var(--accent)" strokeWidth="1.5" />
          <circle cx="96" cy="135" r="4" fill="var(--accent)" />
          <PinLabel x={96} y={196} text="LIDAR 360°" />
          <BusLine d="M140 135 H182 M302 115 H344 M302 155 H344" accent />
          <NodeBox x={182} y={101} w={120} h={68} label="ROS Stack" sub="Nav + Vision" accent />
          <NodeBox x={344} y={76} w={112} h={52} label="ESP32 Drive" sub="Motor Control" copper />
          <NodeBox x={344} y={144} w={112} h={52} label="Android App" sub="Dispatch UI" />
        </>
      );

    case 'ehealth':
      return (
        <>
          <path
            d="M36 98 H76 L86 78 L98 118 L110 86 L120 98 H164"
            stroke="var(--copper)"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <PinLabel x={100} y={136} text="VITAL TELEMETRY" />
          <BusLine d="M164 98 H192 M308 135 H346" accent />
          <NodeBox x={192} y={72} w={116} h={54} label="Arduino" sub="Bio Sensors" copper />
          <NodeBox x={192} y={148} w={116} h={54} label="ANN / DNN" sub="Python ML" accent />
          <BusLine d="M250 126 V148" accent />
          <NodeBox x={346} y={108} w={110} h={54} label="Alert Engine" sub="IEEE CCWC" accent />
        </>
      );

    case 'drone-peon':
      return (
        <>
          <BusLine d="M132 95 H180 M132 175 H180 M302 95 H348 M302 175 H348" accent />
          <BusLine d="M240 124 V146" copper />
          <NodeBox x={24} y={68} w={108} h={54} label="GPS + LIDAR" sub="Guidance" copper />
          <NodeBox x={24} y={148} w={108} h={54} label="GSM Link" sub="MQTT Cloud" />
          <NodeBox x={180} y={68} w={122} h={56} label="Pixhawk" sub="ArduPilot FC" accent />
          <NodeBox x={180} y={146} w={122} h={56} label="Raspberry Pi" sub="Companion SBC" />
          <NodeBox x={348} y={108} w={108} h={54} label="Autonomous" sub="Last-Mile" accent />
        </>
      );

    case 'green-roof':
      return (
        <>
          <BusLine d="M136 135 H182 M304 135 H346" accent />
          <NodeBox x={24} y={74} w={112} h={50} label="Env Sensors" sub="Temp / Moisture" copper />
          <NodeBox x={24} y={146} w={112} h={50} label="Task Queue" sub="FreeRTOS" />
          <BusLine d="M158 99 V171 M136 99 H158 M136 171 H158" />
          <NodeBox x={182} y={103} w={122} h={64} label="ESP32 RTOS" sub="MQTT Client" accent />
          <NodeBox x={346} y={103} w={110} h={64} label="AWS Cloud" sub="Telemetry DB" accent />
        </>
      );

    case 'swarm-robots':
      return (
        <>
          <BusLine d="M126 95 L236 135 M126 175 L236 135 M236 135 L350 95 M236 135 L350 175" dashed accent />
          <NodeBox x={24} y={68} w={104} h={52} label="Unit 01" sub="ROS / SLAM" />
          <NodeBox x={24} y={148} w={104} h={52} label="Unit 02" sub="RFID Node" copper />
          <NodeBox x={184} y={107} w={112} h={56} label="IoT Broker" sub="Swarm Coord" accent />
          <NodeBox x={350} y={68} w={106} h={52} label="Unit 03" sub="SLAM Map" />
          <NodeBox x={350} y={148} w={106} h={52} label="Ward Station" sub="Assist Queue" copper />
        </>
      );

    case 'vehicle-ai':
      return (
        <>
          <rect x="34" y="72" width="136" height="126" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.25" />
          <rect x="52" y="96" width="54" height="34" rx="4" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 2" />
          <rect x="92" y="136" width="60" height="38" rx="4" stroke="var(--copper)" strokeWidth="1.5" />
          <PinLabel x={102} y={88} text="YOLO + OpenCV" />
          <BusLine d="M170 135 H214 M330 105 H358 M330 165 H358" accent />
          <NodeBox x={214} y={103} w={116} h={64} label="Neural Net" sub="TensorFlow" accent />
          <NodeBox x={358} y={76} w={98} h={52} label="Nano BLE" sub="Edge Infer" copper />
          <NodeBox x={358} y={142} w={98} h={52} label="Vector Out" sub="Motion Track" />
        </>
      );

    case 'biometric':
      return (
        <>
          <BusLine d="M134 95 H182 M134 175 H182 M302 135 H348" accent />
          <BusLine d="M158 95 V175" />
          <NodeBox x={24} y={68} w={110} h={52} label="Fingerprint" sub="Biometric ID" copper />
          <NodeBox x={24} y={148} w={110} h={52} label="RFID Reader" sub="Card Scan" />
          <NodeBox x={182} y={103} w={120} h={64} label="STM32 / 8266" sub="GSM + Wi-Fi" accent />
          <NodeBox x={348} y={103} w={108} h={64} label="PHP / MySQL" sub="Cloud Logs" accent />
        </>
      );

    case 'banner-energy':
      return (
        <>
          <path
            d="M42 172 L78 156 L112 162 L146 124 L178 134 L212 96"
            stroke="var(--accent)"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line x1="36" y1="184" x2="218" y2="184" stroke="var(--border-strong)" strokeWidth="1" />
          <PinLabel x={126} y={202} text="PCA ENERGY FORECAST" />
          <BusLine d="M218 135 H252 M356 105 H374 M356 165 H374" accent />
          <NodeBox x={252} y={103} w={104} h={64} label="AWS ML" sub="PCA Model" accent />
          <NodeBox x={364} y={76} w={94} h={52} label="ESP32" sub="Relay Ctrl" copper />
          <NodeBox x={364} y={142} w={94} h={52} label="Load Meter" sub="Telemetry" />
        </>
      );

    case 'incubator-pid':
      return (
        <>
          <BusLine d="M138 104 H184 M304 104 H348" accent />
          <path
            d="M402 132 V186 H82 V132"
            stroke="var(--copper)"
            strokeWidth="1.35"
            strokeDasharray="4 3"
          />
          <PinLabel x={244} y={204} text="CLOSED-LOOP FEEDBACK" />
          <NodeBox x={28} y={76} w={110} h={56} label="Temp / RH" sub="Sensor Read" copper />
          <NodeBox x={184} y={76} w={120} h={56} label="Arduino Uno" sub="PID Controller" accent />
          <NodeBox x={348} y={76} w={106} h={56} label="Actuators" sub="Heat / Fan" />
        </>
      );

    case 'edubot':
      return (
        <>
          <BusLine d="M136 135 H182 M302 105 H348 M302 165 H348" accent />
          <NodeBox x={24} y={108} w={112} h={54} label="Proximity" sub="Obstacle Sense" copper />
          <NodeBox x={182} y={103} w={120} h={64} label="ATmega328P" sub="AVR Logic" accent />
          <NodeBox x={348} y={76} w={108} h={52} label="Drive Train" sub="PWM Motors" />
          <NodeBox x={348} y={142} w={108} h={52} label="STEM Kit" sub="Student Lab" copper />
        </>
      );

    default:
      return (
        <>
          <BusLine d="M136 95 H184 M136 175 H184 M304 135 H348" accent />
          <BusLine d="M160 95 V175" />
          <NodeBox x={24} y={68} w={112} h={52} label="Web Portal" sub="HTML / PHP" accent />
          <NodeBox x={24} y={148} w={112} h={52} label="Android App" sub="Mobile Query" copper />
          <NodeBox x={184} y={103} w={120} h={64} label="Query API" sub="Match Engine" accent />
          <NodeBox x={348} y={103} w={108} h={64} label="MySQL DB" sub="IEEE IEMCON" />
        </>
      );
  }
}
