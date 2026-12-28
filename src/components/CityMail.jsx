import { useEffect, useRef } from "react";
import "./city-mail.css";

// One silhouette and a handful of window paths per layer keep the scene small.
function skyline(depth, width, base, variation) {
  const shapes = ["", "", "", ""];
  for (let x = 0, i = 0; x < 480; x += width, i++) {
    const top = base - ((i * 29 + i * i * 7 + depth * 3) % variation);
    shapes[0] += "M" + x + " " + top + "h" + width + "V156H" + x + "Z";
    if (i % 4 === 1)
      shapes[0] += "M" + (x + 3) + " " + (top - 4) + "h" + (width - 7) + "v5H" + (x + 3) + "Z";
    for (let y = top + 4; y < 151; y += 6) {
      for (let j = x + 3; j < x + width - 3; j += 6) {
        const pattern = (j * 19 + y * 3 + i * i * y + j * y) % 29;
        if (pattern < 12) continue;
        shapes[pattern < 23 ? 1 : pattern < 27 ? 2 : 3] += "M" + j + " " + y + "h3v2h-3Z";
      }
    }
  }
  return shapes;
}
const far = skyline(1, 14, 116, 28);
const near = skyline(2, 22, 139, 35);

function Buildings({ paths, colors }) {
  return (
    <g>
      {paths.map((d, i) => (
        <path key={i} fill={colors[i]} className={i === 3 ? "mail-windows" : undefined} d={d} />
      ))}
    </g>
  );
}

function Letter() {
  return (
    <g transform="translate(234 59)">
      <g className="mail-flight">
        <ellipse rx="79" ry="47" fill="url(#mail-halo)" />
        {[-1, 1].map((side) => (
          <g key={side} transform={"scale(" + side + " 1) translate(21 0)"}>
            <g className="mail-wing">
              <path fill="#9263cf" d="M0-5H10V-8H21V-11H31V-8H34V1H31V5H26V10H20V14H13V17H0Z" />
              <path fill="#e4ccff" d="M0-7H9V-10H20V-13H31V-10H33V-2H30V2H25V7H19V11H12V14H0Z" />
              <path
                fill="#fff6ff"
                d="M0-7H9V-10H20V-13H31V-8H27V-6H17V-4H0ZM9 1H20V-1H28V1H24V3H9ZM8 7H18V9H8Z"
              />
              <path fill="#b882fc" d="M19-2H31V0H19ZM13 4H25V6H13Z" />
            </g>
          </g>
        ))}
        <path fill="#8c256f" d="M-24-16H24V-13H27V15H24V19H-24V16H-27V-13H-24Z" />
        <path fill="#ff689f" d="M-23-15H23V-12H25V13H23V16H-23V13H-25V-12H-23Z" />
        <path fill="#ffaccc" d="M-22 13H-18V10H-13V7H-8V4H8V7H13V10H18V13H22V14H-22Z" />
        <path fill="#c5357b" d="M-25-12H25V-7H20V-4H15V-1H10V2H5V5H-5V2H-10V-1H-15V-4H-20V-7H-25Z" />
        <path
          fill="#ffe5f2"
          d="M-23-15H23V-12H25V-10H20V-7H15V-4H10V-1H5V2H-5V-1H-10V-4H-15V-7H-20V-10H-25V-12H-23Z"
        />
        <path fill="#ff266f" d="M-6-3H-2V-1H2V-3H6V-1H8V3H6V5H4V7H2V9H-2V7H-4V5H-6V3H-8V-1H-6Z" />
        <path fill="white" d="M-6-1H-3V1H-6Z" />
      </g>
    </g>
  );
}

export default function CityMail() {
  const scene = useRef(null);
  useEffect(() => {
    const art = scene.current;
    const observer = new IntersectionObserver(([entry]) => {
      art.classList.toggle("in-view", entry.isIntersecting);
    });
    observer.observe(art);
    return () => observer.disconnect();
  }, []);
  return (
    <svg
      ref={scene}
      className="city-mail"
      viewBox="0 0 480 156"
      width="480"
      height="156"
      shapeRendering="crispEdges"
      focusable="false"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="mail-horizon" x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#361e80" stopOpacity="0" />
          <stop offset=".39" stopColor="#6129b3" stopOpacity=".55" />
          <stop offset=".64" stopColor="#e44494" stopOpacity=".87" />
          <stop offset="1" stopColor="#251640" />
        </linearGradient>
        <radialGradient id="mail-halo">
          <stop stopColor="#ff689d" stopOpacity=".53" />
          <stop offset="1" stopColor="#db3b9e" stopOpacity="0" />
        </radialGradient>
        <path id="mail-star" d="M-1-4H1V-1H4V1H1V4H-1V1H-4V-1H-1Z" />
      </defs>
      <path fill="url(#mail-horizon)" d="M0 0H480V156H0Z" />
      <g fill="#ffebf8">
        <path
          opacity=".78"
          d="M28 50h2v2h-2ZM52 23h2v2h-2ZM98 48h2v2h-2ZM120 16h2v2h-2ZM162 52h2v2h-2ZM206 21h2v2h-2ZM253 13h2v2h-2ZM305 39h2v2h-2ZM345 15h2v2h-2ZM390 51h2v2h-2ZM403 24h2v2h-2ZM114 62h2v2h-2ZM448 40h2v2h-2Z"
        />
        <g className="mail-stars">
          <use href="#mail-star" x="137" y="37" />
          <use href="#mail-star" x="363" y="50" />
          <use href="#mail-star" x="283" y="21" />
          <use href="#mail-star" x="60" y="59" />
        </g>
      </g>
      <path
        fill="#ffe1c7"
        d="M84 22V27H87V31H91V33H98V31H101V29H103V35H100V39H96V41H87V39H83V35H80V26H82V22Z"
      />
      <g className="mail-clouds">
        <path
          fill="#ca62ce"
          opacity=".48"
          d="M0 56H43V60H77V63H0ZM32 66H110V68H32ZM292 66H307V62H323V59H347V63H358V66H375V69H292ZM378 42H440V38H459V35H480V46H378Z"
        />
        <path
          fill="#ff99b7"
          opacity=".58"
          d="M90 76H143V74H160V77H174V79H90ZM333 72H430V74H333ZM188 90H240V92H188Z"
        />
      </g>
      <path
        fill="#63348a"
        d="M0 78H32V80H42V84H60V89H84V93H106V89H122V86H136V82H149V86H176V92H199V97H217V102H264V99H286V94H311V90H330V93H355V88H368V85H382V81H397V77H415V79H436V74H480V156H0Z"
      />
      <Buildings paths={far} colors={["#41216d", "#7b50bf", "#c067d6", "#ff96bf"]} />
      <path
        fill="#25164e"
        d="M83 116V79H88V74H95V58H97V74H104V79H110V116ZM342 112V86H349V81H360V85H366V112Z"
      />
      <path fill="#a07aff" d="M87 83h3v14h-3ZM93 83h3v7h-3ZM100 83h4v18h-4Z" />
      <path className="mail-windows" fill="#ff7bab" d="M94 57h4v3h-4ZM344 90h13v2h-13ZM348 95h14v2h-14Z" />
      <Buildings paths={near} colors={["#201644", "#4d3887", "#ca63bc", "#ffb28e"]} />
      <path fill="#100e21" d="M0 131H94V138H157V144H194V141H247V145H298V139H338V129H365V119H480V156H0Z" />
      <path fill="#b856a4" d="M0 130H94V133H0ZM365 118H480V121H365Z" />
      <path fill="#7f4dba" d="M2 135H86V137H2ZM370 124H480V126H370Z" />
      <g transform="translate(408 118)">
        <path className="cat-tail" d="M6-9H14V-5H18V-3H25V-6H29V-12H33V-5H30V0H15V-2H7Z" fill="#110c24" />
        <path
          fill="#ef81bf"
          d="M-12 0V-13H-10V-19H-7V-22H-11V-26H-14V-41H-11V-38H-8V-35H5V-38H9V-41H12V-26H10V-22H7V-18H10V-13H13V-4H10V0Z"
        />
        <path
          fill="#0c0a22"
          d="M-11 0V-12H-9V-18H-5V-22H-9V-26H-12V-37H-10V-35H-7V-33H6V-36H9V-38H11V-25H9V-21H6V-17H9V-12H12V-3H10V0Z"
        />
        <path
          className="mail-heart"
          fill="#ff558f"
          d="M-8-57H-4V-55H0V-57H4V-55H6V-51H4V-49H2V-47H0V-45H-4V-47H-6V-49H-8V-51H-10V-55H-8Z"
        />
      </g>
      <Letter />
    </svg>
  );
}
