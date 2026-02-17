import svgPaths from "./svg-b7mfulaeef";
import imgLightKeys from "figma:asset/9f0e7ca354075153835f4be43056215c65aceb3e.png";
import imgShadowKeys from "figma:asset/d7e252205f19a060d49265e23518143109c26b31.png";
import imgAiAgent from "figma:asset/1728aee4b728dfb539a5bf29e8c3b6684f87d733.png";
import imgLore from "figma:asset/2c66e49703fda70bf5cc915a8698a582f3eb4bfc.png";
import imgTransmission from "figma:asset/3548fa58325321bb8dced05e78d2bf20783fccca.png";

function OverlayBorderShadow() {
  return (
    <div className="bg-[rgba(0,0,0,0.4)] content-stretch flex flex-col items-start pb-[9.753px] pl-[16.497px] pr-[16.638px] pt-[9px] relative" data-name="Overlay+Border+Shadow">
      <div aria-hidden="true" className="absolute border-2 border-[#6ef3ff] border-solid inset-0 pointer-events-none shadow-[0px_0px_15px_0px_rgba(255,208,0,0.2)]" />
      <div className="flex items-center justify-center relative shrink-0 w-[154.065px]" style={{ "--transform-inner-width": "1184.796875", "--transform-inner-height": "21.59375" } as React.CSSProperties}>
        <div className="flex-none skew-x-10">
          <div className="flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[16.247px] justify-center leading-[0] not-italic relative text-[#6ef3ff] text-[16px] text-shadow-[0px_0px_10px_#6ef3ff] tracking-[3px] uppercase w-[151.2px]">
            <p className="leading-[normal] whitespace-pre-wrap">Musiq Matrix</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex items-center left-[-3.08px] top-[calc(50%-0.5px)]" data-name="Container">
      <div className="flex items-center justify-center relative shrink-0 w-[193.371px]" style={{ "--transform-inner-width": "1184.796875", "--transform-inner-height": "21.59375" } as React.CSSProperties}>
        <div className="-skew-x-10 flex-none">
          <OverlayBorderShadow />
        </div>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute inset-[12.5%]" data-name="Group">
      <div className="absolute inset-[-5.56%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
          <g id="Group">
            <path d={svgPaths.p214380} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.p9656c80} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.p1769d500} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.p10a8e280} id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Svg() {
  return (
    <div className="overflow-clip relative shrink-0 size-[12px]" data-name="SVG">
      <Group />
    </div>
  );
}

function IconifyIcon() {
  return (
    <div className="relative shrink-0" data-name="iconify-icon">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative">
        <Svg />
      </div>
    </div>
  );
}

function Border() {
  return (
    <div className="content-stretch flex gap-[8px] items-center pb-[10px] pt-[9px] px-[13px] relative self-stretch shrink-0" data-name="Border">
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0)] border-b-2 border-l border-r border-solid border-t inset-0 pointer-events-none" />
      <IconifyIcon />
      <div className="flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[12px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-shadow-[0px_0px_8px_white] text-white tracking-[1.5px] uppercase w-[78.31px]">
        <p className="leading-[normal] whitespace-pre-wrap">Dashboard</p>
      </div>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute inset-[8.33%_12.5%]" data-name="Group">
      <div className="absolute inset-[-5%_-5.56%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 11">
          <g id="Group">
            <path d={svgPaths.p24814180} id="Vector" stroke="var(--stroke-0, #E6E6EA)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.5" />
            <path d={svgPaths.p20f86280} id="Vector_2" stroke="var(--stroke-0, #E6E6EA)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.5" />
            <path d={svgPaths.p24598a80} id="Vector_3" stroke="var(--stroke-0, #E6E6EA)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Svg1() {
  return (
    <div className="overflow-clip relative shrink-0 size-[12px]" data-name="SVG">
      <Group1 />
    </div>
  );
}

function IconifyIcon1() {
  return (
    <div className="relative shrink-0" data-name="iconify-icon">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative">
        <Svg1 />
      </div>
    </div>
  );
}

function Border1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center px-[13px] py-[9px] relative self-stretch shrink-0" data-name="Border">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none" />
      <IconifyIcon1 />
      <div className="flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[12px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(230,230,234,0.5)] tracking-[1.5px] uppercase w-[69.61px]">
        <p className="leading-[normal] whitespace-pre-wrap">Archives</p>
      </div>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute inset-[8.33%]" data-name="Group">
      <div className="absolute inset-[-5%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 11">
          <g id="Group">
            <path d={svgPaths.p1fdda198} id="Vector" stroke="var(--stroke-0, #E6E6EA)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.5" />
            <path d={svgPaths.p7e84200} id="Vector_2" stroke="var(--stroke-0, #E6E6EA)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.5" />
            <path d={svgPaths.p2a0c9fa0} id="Vector_3" stroke="var(--stroke-0, #E6E6EA)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.5" />
            <path d={svgPaths.p3f5691a0} id="Vector_4" stroke="var(--stroke-0, #E6E6EA)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Svg2() {
  return (
    <div className="overflow-clip relative shrink-0 size-[12px]" data-name="SVG">
      <Group2 />
    </div>
  );
}

function IconifyIcon2() {
  return (
    <div className="relative shrink-0" data-name="iconify-icon">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative">
        <Svg2 />
      </div>
    </div>
  );
}

function Border2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center px-[13px] py-[9px] relative self-stretch shrink-0" data-name="Border">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none" />
      <IconifyIcon2 />
      <div className="flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[12px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(230,230,234,0.5)] tracking-[1.5px] uppercase w-[87.02px]">
        <p className="leading-[normal] whitespace-pre-wrap">Neural Net</p>
      </div>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute inset-[8.41%_12.68%]" data-name="Group">
      <div className="absolute inset-[-5.01%_-5.58%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.95666 10.9821">
          <g id="Group">
            <path d={svgPaths.p3961700} id="Vector" stroke="var(--stroke-0, #E6E6EA)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.5" />
            <path d={svgPaths.p27d0e880} id="Vector_2" stroke="var(--stroke-0, #E6E6EA)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Svg3() {
  return (
    <div className="overflow-clip relative shrink-0 size-[12px]" data-name="SVG">
      <Group3 />
    </div>
  );
}

function IconifyIcon3() {
  return (
    <div className="relative shrink-0" data-name="iconify-icon">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative">
        <Svg3 />
      </div>
    </div>
  );
}

function Border3() {
  return (
    <div className="content-stretch flex gap-[8px] items-center px-[13px] py-[9px] relative self-stretch shrink-0" data-name="Border">
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none" />
      <IconifyIcon3 />
      <div className="flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[12px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[rgba(230,230,234,0.5)] tracking-[1.5px] uppercase w-[52.2px]">
        <p className="leading-[normal] whitespace-pre-wrap">System</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex gap-[32px] items-start left-[396.42px] top-[calc(50%-0.5px)]" data-name="Container">
      <Border />
      <Border1 />
      <Border2 />
      <Border3 />
    </div>
  );
}

function Container3() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start py-px relative">
        <div className="flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[11px] justify-center leading-[0] not-italic relative shrink-0 text-[#34d399] text-[11px] text-shadow-[0px_0px_8px_#34d399] w-[72.61px]">
          <p className="leading-[normal] whitespace-pre-wrap">CORE ONLINE</p>
        </div>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start py-px relative">
        <div className="flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[11px] justify-center leading-[0] not-italic relative shrink-0 text-[11px] text-[rgba(230,230,234,0.5)] text-shadow-[0px_0px_8px_#34d399] w-[6.61px]">
          <p className="leading-[normal] whitespace-pre-wrap">|</p>
        </div>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start py-px relative">
        <div className="flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[11px] justify-center leading-[0] not-italic relative shrink-0 text-[#34d399] text-[11px] text-shadow-[0px_0px_8px_#34d399] w-[66px]">
          <p className="leading-[normal] whitespace-pre-wrap">CMD. RELIC</p>
        </div>
      </div>
    </div>
  );
}

function OverlayBorder() {
  return (
    <div className="-translate-y-1/2 absolute bg-[rgba(0,0,0,0.3)] content-stretch flex gap-[12px] items-center left-[1172.78px] px-[15px] py-[7px] rounded-[20px] top-[calc(50%-0.5px)]" data-name="Overlay+Border">
      <div aria-hidden="true" className="absolute border border-[rgba(0,255,157,0.3)] border-solid inset-0 pointer-events-none rounded-[20px]" />
      <div className="bg-[#34d399] rounded-[4px] shadow-[0px_0px_8px_0px_#34d399] shrink-0 size-[8px]" data-name="Background+Shadow" />
      <Container3 />
      <Container4 />
      <Container5 />
    </div>
  );
}

function Header() {
  return (
    <div className="bg-gradient-to-r from-[rgba(255,208,0,0)] h-[64px] relative shrink-0 to-[rgba(255,208,0,0)] via-1/2 via-[rgba(255,208,0,0.05)] w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[rgba(255,208,0,0.2)] border-b border-solid inset-0 pointer-events-none" />
      <Container1 />
      <Container2 />
      <OverlayBorder />
    </div>
  );
}

function HeaderMargin() {
  return (
    <div className="content-stretch flex flex-col h-[84px] items-start pb-[20px] relative shrink-0 w-full" data-name="Header:margin">
      <Header />
    </div>
  );
}

function Container7() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start py-px relative">
        <div className="flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[12px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-shadow-[0px_2px_4px_rgba(0,0,0,0.5)] text-white tracking-[1px] uppercase w-[114.81px]">
          <p className="leading-[normal] whitespace-pre-wrap">Digital Assets</p>
        </div>
      </div>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute inset-[8.33%_12.5%]" data-name="Group">
      <div className="absolute inset-[-5%_-5.56%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.33333 9.16667">
          <g id="Group">
            <path d={svgPaths.p3e78b480} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.833333" />
            <path d={svgPaths.p230e300} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.833333" />
            <path d={svgPaths.p35c24100} id="Vector_3" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.833333" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Svg4() {
  return (
    <div className="overflow-clip relative shrink-0 size-[10px]" data-name="SVG">
      <Group4 />
    </div>
  );
}

function IconifyIcon4() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[6px] top-[3px]" data-name="iconify-icon">
      <Svg4 />
    </div>
  );
}

function BackgroundShadow() {
  return (
    <div className="bg-[#6ef3ff] h-[21px] relative rounded-[2px] shadow-[0px_0px_10px_0px_rgba(255,208,0,0.6)] shrink-0 w-[59.81px]" data-name="Background+Shadow">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <IconifyIcon4 />
        <div className="-translate-y-1/2 absolute flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[9px] justify-center leading-[0] left-[16px] not-italic text-[9px] text-black top-[12.5px] w-[37.81px]">
          <p className="leading-[normal] whitespace-pre-wrap">{` SECURE`}</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder() {
  return (
    <div className="content-stretch flex items-center justify-between pb-[9px] relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.1)] border-b border-solid inset-0 pointer-events-none" />
      <Container7 />
      <BackgroundShadow />
    </div>
  );
}

function Assets() {
  return <div className="flex-[1_0_0] min-h-px min-w-px opacity-90 w-[316px]" data-name="Assets" />;
}

function OverlayBorderShadow1() {
  return (
    <div className="bg-[rgba(255,255,255,0)] h-[83.14px] relative rounded-[4px] shrink-0 w-full" data-name="Overlay+Border+Shadow">
      <div className="content-stretch flex flex-col items-start justify-center overflow-clip p-px relative rounded-[inherit] size-full">
        <Assets />
        <div className="absolute bg-gradient-to-b from-[rgba(255,208,0,0)] inset-px to-[rgba(255,208,0,0.1)]" data-name="Gradient" />
      </div>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_20px_1px_rgba(0,0,0,0.5)]" />
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Container8() {
  return (
    <div className="h-[33.19px] overflow-clip relative shrink-0 w-full" data-name="Container">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[18px] left-0 not-italic text-[#ccc] text-[12px] text-shadow-[0px_1px_2px_rgba(0,0,0,0.8)] top-[17.5px] w-[280.18px] whitespace-pre-wrap">
        <p className="mb-0">Manage tokenized audio fragments and secure…</p>
        <p>blockchain items in the vault.</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="h-[12px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col h-full items-start py-px relative">
        <div className="flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[10px] justify-center leading-[0] not-italic relative shrink-0 text-[#6ef3ff] text-[10px] w-[72px]">
          <p className="leading-[normal] whitespace-pre-wrap">VAULT: 12.4K</p>
        </div>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="h-[12px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col h-full items-start py-px relative">
        <div className="flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[10px] justify-center leading-[0] not-italic relative shrink-0 text-[#6ef3ff] text-[10px] w-[60px]">
          <p className="leading-[normal] whitespace-pre-wrap">SYNC: AUTO</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder1() {
  return (
    <div className="content-stretch flex items-start justify-between pt-[9px] relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.1)] border-dashed border-t inset-0 pointer-events-none" />
      <Container9 />
      <Container10 />
    </div>
  );
}

function Container6() {
  return (
    <div className="relative shrink-0 w-[350px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start p-[16px] relative w-full">
        <HorizontalBorder />
        <OverlayBorderShadow1 />
        <Container8 />
        <HorizontalBorder1 />
      </div>
    </div>
  );
}

function Card1DigitalAssets() {
  return (
    <div className="backdrop-blur-[12px] bg-[rgba(20,20,25,0.65)] relative rounded-[6px] shrink-0 w-full" data-name="Card 1: Digital Assets">
      <div className="content-stretch flex flex-col items-start justify-center overflow-clip p-px relative rounded-[inherit] w-full">
        <div className="absolute bg-gradient-to-r from-[rgba(110,243,255,0)] h-[2px] left-px opacity-50 right-px to-[rgba(110,243,255,0)] top-px via-1/2 via-[#6ef3ff]" data-name="Horizontal Divider" />
        <Container6 />
      </div>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_20px_1px_rgba(255,208,0,0.05)]" />
      <div aria-hidden="true" className="absolute border border-[rgba(255,208,0,0.4)] border-solid inset-0 pointer-events-none rounded-[6px] shadow-[0px_10px_30px_-10px_rgba(0,0,0,0.8)]" />
    </div>
  );
}

function Container12() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start py-px relative">
        <div className="flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[12px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-shadow-[0px_2px_4px_rgba(0,0,0,0.5)] text-white tracking-[1px] uppercase w-[82.02px]">
          <p className="leading-[normal] whitespace-pre-wrap">Light Keys</p>
        </div>
      </div>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute inset-[8.33%]" data-name="Group">
      <div className="absolute inset-[-5%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.16667 9.16667">
          <g id="Group">
            <path d={svgPaths.p8788700} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.833333" />
            <path d={svgPaths.p18897a00} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.833333" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Svg5() {
  return (
    <div className="overflow-clip relative shrink-0 size-[10px]" data-name="SVG">
      <Group5 />
    </div>
  );
}

function IconifyIcon5() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[6px] top-[3px]" data-name="iconify-icon">
      <Svg5 />
    </div>
  );
}

function BackgroundShadow1() {
  return (
    <div className="bg-[#34d399] h-[21px] relative rounded-[2px] shadow-[0px_0px_10px_0px_rgba(255,208,0,0.6)] shrink-0 w-[59.81px]" data-name="Background+Shadow">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <IconifyIcon5 />
        <div className="-translate-y-1/2 absolute flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[9px] justify-center leading-[0] left-[16px] not-italic text-[9px] text-black top-[12.5px] w-[37.81px]">
          <p className="leading-[normal] whitespace-pre-wrap">{` ACTIVE`}</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder2() {
  return (
    <div className="content-stretch flex items-center justify-between pb-[9px] relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.1)] border-b border-solid inset-0 pointer-events-none" />
      <Container12 />
      <BackgroundShadow1 />
    </div>
  );
}

function LightKeys() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px opacity-90 relative w-[316px]" data-name="Light Keys">
      <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[222.54%] left-0 max-w-none top-[-61.27%] w-full" src={imgLightKeys} />
      </div>
    </div>
  );
}

function OverlayBorderShadow2() {
  return (
    <div className="bg-[rgba(255,255,255,0)] h-[83.14px] relative rounded-[4px] shrink-0 w-full" data-name="Overlay+Border+Shadow">
      <div className="content-stretch flex flex-col items-start justify-center overflow-clip p-px relative rounded-[inherit] size-full">
        <LightKeys />
        <div className="absolute bg-gradient-to-b from-[rgba(255,208,0,0)] inset-px to-[rgba(255,208,0,0.1)]" data-name="Gradient" />
      </div>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_20px_1px_rgba(0,0,0,0.5)]" />
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Container13() {
  return (
    <div className="h-[33.19px] overflow-clip relative shrink-0 w-full" data-name="Container">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[18px] left-0 not-italic text-[#ccc] text-[12px] text-shadow-[0px_1px_2px_rgba(0,0,0,0.8)] top-[17.5px] w-[311.09px] whitespace-pre-wrap">
        <p className="mb-0">Harmonic frequencies aligned with major scales and…</p>
        <p>uplifting energy signatures.</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="h-[12px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col h-full items-start py-px relative">
        <div className="flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[10px] justify-center leading-[0] not-italic relative shrink-0 text-[#6ef3ff] text-[10px] w-[66px]">
          <p className="leading-[normal] whitespace-pre-wrap">FREQ: 432Hz</p>
        </div>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="h-[12px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col h-full items-start py-px relative">
        <div className="flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[10px] justify-center leading-[0] not-italic relative shrink-0 text-[#6ef3ff] text-[10px] w-[48px]">
          <p className="leading-[normal] whitespace-pre-wrap">KEYS: 12</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder3() {
  return (
    <div className="content-stretch flex items-start justify-between pt-[9px] relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.1)] border-dashed border-t inset-0 pointer-events-none" />
      <Container14 />
      <Container15 />
    </div>
  );
}

function Container11() {
  return (
    <div className="relative shrink-0 w-[350px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start p-[16px] relative w-full">
        <HorizontalBorder2 />
        <OverlayBorderShadow2 />
        <Container13 />
        <HorizontalBorder3 />
      </div>
    </div>
  );
}

function Card2LightKeys() {
  return (
    <div className="backdrop-blur-[12px] bg-[rgba(20,20,25,0.65)] relative rounded-[6px] shrink-0 w-full" data-name="Card 2: Light Keys">
      <div className="content-stretch flex flex-col items-start justify-center overflow-clip p-px relative rounded-[inherit] w-full">
        <div className="absolute bg-gradient-to-r from-[rgba(110,243,255,0)] h-[2px] left-px opacity-50 right-px to-[rgba(110,243,255,0)] top-px via-1/2 via-[#6ef3ff]" data-name="Horizontal Divider" />
        <Container11 />
      </div>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_20px_1px_rgba(255,208,0,0.05)]" />
      <div aria-hidden="true" className="absolute border border-[rgba(255,208,0,0.4)] border-solid inset-0 pointer-events-none rounded-[6px] shadow-[0px_10px_30px_-10px_rgba(0,0,0,0.8)]" />
    </div>
  );
}

function Container17() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start py-px relative">
        <div className="flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[12px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-shadow-[0px_2px_4px_rgba(0,0,0,0.5)] text-white tracking-[1px] uppercase w-[90.2px]">
          <p className="leading-[normal] whitespace-pre-wrap">Shadow Keys</p>
        </div>
      </div>
    </div>
  );
}

function Svg6() {
  return (
    <div className="relative shrink-0 size-[10px]" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g clipPath="url(#clip0_1_270)" id="SVG">
          <path d={svgPaths.p3224f800} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.833333" />
        </g>
        <defs>
          <clipPath id="clip0_1_270">
            <rect fill="white" height="10" width="10" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconifyIcon6() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[6px] top-[3px]" data-name="iconify-icon">
      <Svg6 />
    </div>
  );
}

function BackgroundShadow2() {
  return (
    <div className="bg-[#555] h-[21px] relative rounded-[2px] shadow-[0px_0px_10px_0px_rgba(255,208,0,0.6)] shrink-0 w-[65.2px]" data-name="Background+Shadow">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <IconifyIcon6 />
        <div className="-translate-y-1/2 absolute flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[9px] justify-center leading-[0] left-[16px] not-italic text-[9px] text-white top-[12.5px] w-[43.2px]">
          <p className="leading-[normal] whitespace-pre-wrap">{` DORMANT`}</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder4() {
  return (
    <div className="content-stretch flex items-center justify-between pb-[9px] relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.1)] border-b border-solid inset-0 pointer-events-none" />
      <Container17 />
      <BackgroundShadow2 />
    </div>
  );
}

function ShadowKeys() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px opacity-90 relative w-[316px]" data-name="Shadow Keys">
      <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[222.54%] left-0 max-w-none top-[-61.27%] w-full" src={imgShadowKeys} />
      </div>
    </div>
  );
}

function OverlayBorderShadow3() {
  return (
    <div className="bg-[rgba(255,255,255,0)] h-[83.14px] relative rounded-[4px] shrink-0 w-full" data-name="Overlay+Border+Shadow">
      <div className="content-stretch flex flex-col items-start justify-center overflow-clip p-px relative rounded-[inherit] size-full">
        <ShadowKeys />
        <div className="absolute bg-gradient-to-b from-[rgba(255,208,0,0)] inset-px to-[rgba(255,208,0,0.1)]" data-name="Gradient" />
      </div>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_20px_1px_rgba(0,0,0,0.5)]" />
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Container18() {
  return (
    <div className="h-[33.19px] overflow-clip relative shrink-0 w-full" data-name="Container">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[18px] left-0 not-italic text-[#ccc] text-[12px] text-shadow-[0px_1px_2px_rgba(0,0,0,0.8)] top-[17.5px] w-[274.37px] whitespace-pre-wrap">
        <p className="mb-0">Minor keys and dissonant structures for deep,…</p>
        <p>atmospheric soundscapes.</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="h-[12px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col h-full items-start py-px relative">
        <div className="flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[10px] justify-center leading-[0] not-italic relative shrink-0 text-[#6ef3ff] text-[10px] w-[60px]">
          <p className="leading-[normal] whitespace-pre-wrap">DEPTH: 88%</p>
        </div>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="h-[12px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col h-full items-start py-px relative">
        <div className="flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[10px] justify-center leading-[0] not-italic relative shrink-0 text-[#6ef3ff] text-[10px] w-[42px]">
          <p className="leading-[normal] whitespace-pre-wrap">KEYS: 8</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder5() {
  return (
    <div className="content-stretch flex items-start justify-between pt-[9px] relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.1)] border-dashed border-t inset-0 pointer-events-none" />
      <Container19 />
      <Container20 />
    </div>
  );
}

function Container16() {
  return (
    <div className="relative shrink-0 w-[350px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start p-[16px] relative w-full">
        <HorizontalBorder4 />
        <OverlayBorderShadow3 />
        <Container18 />
        <HorizontalBorder5 />
      </div>
    </div>
  );
}

function Card3ShadowKeys() {
  return (
    <div className="backdrop-blur-[12px] bg-[rgba(20,20,25,0.65)] relative rounded-[6px] shrink-0 w-full" data-name="Card 3: Shadow Keys">
      <div className="content-stretch flex flex-col items-start justify-center overflow-clip p-px relative rounded-[inherit] w-full">
        <div className="absolute bg-gradient-to-r from-[rgba(110,243,255,0)] h-[2px] left-px opacity-50 right-px to-[rgba(110,243,255,0)] top-px via-1/2 via-[#6ef3ff]" data-name="Horizontal Divider" />
        <Container16 />
      </div>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_20px_1px_rgba(255,208,0,0.05)]" />
      <div aria-hidden="true" className="absolute border border-[rgba(255,208,0,0.4)] border-solid inset-0 pointer-events-none rounded-[6px] shadow-[0px_10px_30px_-10px_rgba(0,0,0,0.8)]" />
    </div>
  );
}

function LeftColumn() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] h-full items-start overflow-clip p-[4px] relative shrink-0 w-[360px]" data-name="Left Column">
      <Card1DigitalAssets />
      <Card2LightKeys />
      <Card3ShadowKeys />
    </div>
  );
}

function AiAgent() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px opacity-90 relative w-[588px]" data-name="AI Agent">
      <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[121.84%] left-0 max-w-none top-0 w-full" src={imgAiAgent} />
      </div>
    </div>
  );
}

function BackgroundBorderShadow() {
  return (
    <div className="bg-black h-[726px] relative shrink-0 w-[590px]" data-name="Background+Border+Shadow">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center overflow-clip p-px relative rounded-[inherit] size-full">
        <AiAgent />
        <div className="absolute bg-gradient-to-b from-[rgba(255,208,0,0)] inset-[0.14%_1px_59.97%_1px] to-[rgba(255,208,0,0)] via-1/2 via-[rgba(255,208,0,0.1)]" data-name="Gradient" />
      </div>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_50px_1px_black]" />
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function OverlayBorderOverlayBlur() {
  return (
    <div className="absolute backdrop-blur-[2px] bg-[rgba(0,0,0,0.7)] right-[33px] rounded-[4px] top-[33px]" data-name="Overlay+Border+OverlayBlur">
      <div aria-hidden="true" className="absolute border border-[rgba(255,208,0,0.2)] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end pb-[12.99px] pt-[12.39px] px-[17px] relative">
        <div className="flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[71px] justify-center leading-[17.6px] not-italic relative shrink-0 text-[#6ef3ff] text-[11px] text-right text-shadow-[0px_0px_10px_rgba(0,0,0,0.9)] w-[125.41px] whitespace-pre-wrap">
          <p className="mb-0">ID: 8492-AX</p>
          <p className="mb-0">SYNC: 99.9%</p>
          <p className="mb-0">LATENCY: 4ms</p>
          <p>STATUS: INTERACTIVE</p>
        </div>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start py-px relative">
        <div className="flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[10px] justify-center leading-[0] not-italic relative shrink-0 text-[#6ef3ff] text-[10px] tracking-[2px] w-[136px]">
          <p className="leading-[normal] whitespace-pre-wrap">SECURE_CHANNEL_01</p>
        </div>
      </div>
    </div>
  );
}

function Svg7() {
  return (
    <div className="relative shrink-0 size-[10px]" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g id="SVG">
          <path d={svgPaths.p950e0e0} id="Vector" stroke="var(--stroke-0, #34D399)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.833333" />
        </g>
      </svg>
    </div>
  );
}

function IconifyIcon7() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="iconify-icon">
      <Svg7 />
    </div>
  );
}

function Container22() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative">
        <IconifyIcon7 />
      </div>
    </div>
  );
}

function OverlayHorizontalBorder() {
  return (
    <div className="bg-[rgba(255,208,0,0.15)] relative shrink-0 w-[557.8px]" data-name="Overlay+HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[rgba(255,208,0,0.2)] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between pb-[9px] pt-[8px] px-[16px] relative w-full">
        <Container21 />
        <Container22 />
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#aaa] text-[13px] w-full">
        <p className="leading-[normal] whitespace-pre-wrap">[SYSTEM]: Handshake complete. Encryption: AES-256.</p>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[#aaa] text-[13px] w-full">
        <p className="leading-[normal] whitespace-pre-wrap">{`[SYSTEM]: User "Relic" identified. Biometrics match.`}</p>
      </div>
    </div>
  );
}

function BackgroundVerticalBorder() {
  return (
    <div className="bg-gradient-to-r from-[rgba(255,208,0,0.1)] relative shrink-0 to-[rgba(255,208,0,0)] w-full" data-name="Background+VerticalBorder">
      <div aria-hidden="true" className="absolute border-[#6ef3ff] border-l-4 border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex flex-col items-start pl-[16px] py-[6px] relative w-full">
        <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[34px] justify-center leading-[normal] not-italic relative shrink-0 text-[14px] text-shadow-[0px_0px_10px_rgba(255,255,255,0.3)] text-white w-[441.22px] whitespace-pre-wrap">
          <p className="mb-0">{`"Welcome back, Commander. Awaiting your directive for the next`}</p>
          <p>{`session."`}</p>
        </div>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="min-h-[100px] relative shrink-0 w-[557.8px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[10px] items-start justify-end min-h-[inherit] p-[20px] relative w-full">
        <Container24 />
        <Container25 />
        <BackgroundVerticalBorder />
      </div>
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute inset-[8.33%_20.83%]" data-name="Group">
      <div className="absolute inset-[-5%_-7.14%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.66667 9.16667">
          <g id="Group">
            <path d={svgPaths.p2d38a050} id="Vector" stroke="var(--stroke-0, #6EF3FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.833333" />
            <path d={svgPaths.p3849f640} id="Vector_2" stroke="var(--stroke-0, #6EF3FF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.833333" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Svg8() {
  return (
    <div className="relative shrink-0 size-[10px]" data-name="SVG">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Group6 />
      </div>
    </div>
  );
}

function OverlayHorizontalBorder1() {
  return (
    <div className="bg-[rgba(0,0,0,0.4)] relative shrink-0 w-[557.8px]" data-name="Overlay+HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.1)] border-solid border-t inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[10px] items-center justify-center pb-[13px] pt-[14px] px-[12px] relative w-full">
        <Svg8 />
        <div className="flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[10px] justify-center leading-[0] not-italic relative shrink-0 text-[#6ef3ff] text-[10px] text-center tracking-[3px] uppercase w-[180px]">
          <p className="leading-[normal] whitespace-pre-wrap">Voice Command Active</p>
        </div>
      </div>
    </div>
  );
}

function OverlayBorderShadowOverlayBlur() {
  return (
    <div className="absolute backdrop-blur-[10px] bg-[rgba(10,10,15,0.9)] bottom-[41px] left-[5.14%] right-[5.14%] rounded-[8px]" data-name="Overlay+Border+Shadow+OverlayBlur">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] w-full">
        <OverlayHorizontalBorder />
        <Container23 />
        <OverlayHorizontalBorder1 />
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(255,208,0,0.6)] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_20px_50px_0px_rgba(0,0,0,0.8),0px_0px_30px_0px_rgba(255,208,0,0.1)]" />
    </div>
  );
}

function CenterColumn() {
  return (
    <div className="backdrop-blur-[5px] bg-[rgba(5,5,8,0.8)] h-full relative shrink-0 w-[624px]" data-name="Center Column">
      <div className="content-stretch flex flex-col items-start justify-center overflow-clip px-[17px] py-px relative rounded-[inherit] size-full">
        <BackgroundBorderShadow />
        <OverlayBorderOverlayBlur />
        <OverlayBorderShadowOverlayBlur />
        <div className="absolute bg-[rgba(255,255,255,0)] left-[-1px] rounded-tl-[8px] size-[40px] top-[-1px]" data-name="Overlay+Border+Shadow">
          <div aria-hidden="true" className="absolute border-[#6ef3ff] border-l-3 border-solid border-t-3 inset-0 pointer-events-none rounded-tl-[8px] shadow-[0px_0px_15px_0px_#6ef3ff]" />
        </div>
        <div className="absolute bg-[rgba(255,255,255,0)] right-[-1px] rounded-tr-[8px] size-[40px] top-[-1px]" data-name="Overlay+Border+Shadow">
          <div aria-hidden="true" className="absolute border-[#6ef3ff] border-r-3 border-solid border-t-3 inset-0 pointer-events-none rounded-tr-[8px] shadow-[0px_0px_15px_0px_#6ef3ff]" />
        </div>
        <div className="absolute bg-[rgba(255,255,255,0)] bottom-[-1px] left-[-1px] rounded-bl-[8px] size-[40px]" data-name="Overlay+Border+Shadow">
          <div aria-hidden="true" className="absolute border-[#6ef3ff] border-b-3 border-l-3 border-solid inset-0 pointer-events-none rounded-bl-[8px] shadow-[0px_0px_15px_0px_#6ef3ff]" />
        </div>
        <div className="absolute bg-[rgba(255,255,255,0)] bottom-[-1px] right-[-1px] rounded-br-[8px] size-[40px]" data-name="Overlay+Border+Shadow">
          <div aria-hidden="true" className="absolute border-[#6ef3ff] border-b-3 border-r-3 border-solid inset-0 pointer-events-none rounded-br-[8px] shadow-[0px_0px_15px_0px_#6ef3ff]" />
        </div>
      </div>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_40px_1px_rgba(0,0,0,0.5)]" />
      <div aria-hidden="true" className="absolute border border-[rgba(255,208,0,0.3)] border-solid inset-0 pointer-events-none shadow-[0px_0px_60px_0px_rgba(0,0,0,0.7)]" />
    </div>
  );
}

function Container27() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start py-px relative">
        <div className="flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[12px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-shadow-[0px_2px_4px_rgba(0,0,0,0.5)] text-white tracking-[1px] uppercase w-[98.41px]">
          <p className="leading-[normal] whitespace-pre-wrap">Vibe Blender</p>
        </div>
      </div>
    </div>
  );
}

function Svg9() {
  return (
    <div className="relative shrink-0 size-[10px]" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g clipPath="url(#clip0_1_254)" id="SVG">
          <path d={svgPaths.p22f99360} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.833333" />
        </g>
        <defs>
          <clipPath id="clip0_1_254">
            <rect fill="white" height="10" width="10" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconifyIcon8() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[6px] top-[3px]" data-name="iconify-icon">
      <Svg9 />
    </div>
  );
}

function BackgroundShadow3() {
  return (
    <div className="bg-[#6ef3ff] h-[21px] relative rounded-[2px] shadow-[0px_0px_10px_0px_rgba(255,208,0,0.6)] shrink-0 w-[54.41px]" data-name="Background+Shadow">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <IconifyIcon8 />
        <div className="-translate-y-1/2 absolute flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[9px] justify-center leading-[0] left-[16px] not-italic text-[9px] text-black top-[12.5px] w-[32.41px]">
          <p className="leading-[normal] whitespace-pre-wrap">{` READY`}</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder6() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.1)] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pb-[9px] relative w-full">
          <Container27 />
          <BackgroundShadow3 />
        </div>
      </div>
    </div>
  );
}

function Mixer() {
  return <div className="flex-[1_0_0] min-h-px min-w-px opacity-90 w-[316px]" data-name="Mixer" />;
}

function OverlayBorderShadow4() {
  return (
    <div className="bg-[rgba(255,255,255,0)] h-[83.14px] relative rounded-[4px] shrink-0 w-full" data-name="Overlay+Border+Shadow">
      <div className="content-stretch flex flex-col items-start justify-center overflow-clip p-px relative rounded-[inherit] size-full">
        <Mixer />
        <div className="absolute bg-gradient-to-b from-[rgba(255,208,0,0)] inset-px to-[rgba(255,208,0,0.1)]" data-name="Gradient" />
      </div>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_20px_1px_rgba(0,0,0,0.5)]" />
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Container28() {
  return (
    <div className="h-[33.19px] overflow-clip relative shrink-0 w-full" data-name="Container">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[18px] left-0 not-italic text-[#ccc] text-[12px] text-shadow-[0px_1px_2px_rgba(0,0,0,0.8)] top-[17.5px] w-[311.59px] whitespace-pre-wrap">
        <p className="mb-0">Fuse music styles using AI generative layers to creat…</p>
        <p>unique audio stems.</p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="h-[12px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col h-full items-start py-px relative">
        <div className="flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[10px] justify-center leading-[0] not-italic relative shrink-0 text-[#6ef3ff] text-[10px] w-[54px]">
          <p className="leading-[normal] whitespace-pre-wrap">LOAD: 34%</p>
        </div>
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="h-[12px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col h-full items-start py-px relative">
        <div className="flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[10px] justify-center leading-[0] not-italic relative shrink-0 text-[#6ef3ff] text-[10px] w-[48px]">
          <p className="leading-[normal] whitespace-pre-wrap">STEMS: 4</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder7() {
  return (
    <div className="content-stretch flex items-start justify-between pt-[9px] relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.1)] border-dashed border-t inset-0 pointer-events-none" />
      <Container29 />
      <Container30 />
    </div>
  );
}

function Container26() {
  return (
    <div className="relative shrink-0 w-[350px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start p-[16px] relative w-full">
        <HorizontalBorder6 />
        <OverlayBorderShadow4 />
        <Container28 />
        <HorizontalBorder7 />
      </div>
    </div>
  );
}

function Card4VibeBlender() {
  return (
    <div className="backdrop-blur-[12px] bg-[rgba(20,20,25,0.65)] relative rounded-[6px] shrink-0 w-full" data-name="Card 4: Vibe Blender">
      <div className="content-stretch flex flex-col items-start justify-center overflow-clip p-px relative rounded-[inherit] w-full">
        <div className="absolute bg-gradient-to-r from-[rgba(110,243,255,0)] h-[2px] left-px opacity-50 right-px to-[rgba(110,243,255,0)] top-px via-1/2 via-[#6ef3ff]" data-name="Horizontal Divider" />
        <Container26 />
      </div>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_20px_1px_rgba(255,208,0,0.05)]" />
      <div aria-hidden="true" className="absolute border border-[rgba(255,208,0,0.4)] border-solid inset-0 pointer-events-none rounded-[6px] shadow-[0px_10px_30px_-10px_rgba(0,0,0,0.8)]" />
    </div>
  );
}

function Container32() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start py-px relative">
        <div className="flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[12px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-shadow-[0px_2px_4px_rgba(0,0,0,0.5)] text-white tracking-[1px] uppercase w-[123.02px]">
          <p className="leading-[normal] whitespace-pre-wrap">Integrated Lore</p>
        </div>
      </div>
    </div>
  );
}

function Svg10() {
  return (
    <div className="relative shrink-0 size-[10px]" data-name="SVG">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 10">
        <g clipPath="url(#clip0_1_251)" id="SVG">
          <path d={svgPaths.p3be0fe00} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.833333" />
        </g>
        <defs>
          <clipPath id="clip0_1_251">
            <rect fill="white" height="10" width="10" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconifyIcon9() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[6px] top-[3px]" data-name="iconify-icon">
      <Svg10 />
    </div>
  );
}

function BackgroundShadow4() {
  return (
    <div className="bg-[#6ef3ff] h-[21px] relative rounded-[2px] shadow-[0px_0px_10px_0px_rgba(255,208,0,0.6)] shrink-0 w-[59.81px]" data-name="Background+Shadow">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <IconifyIcon9 />
        <div className="-translate-y-1/2 absolute flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[9px] justify-center leading-[0] left-[16px] not-italic text-[9px] text-black top-[12.5px] w-[37.81px]">
          <p className="leading-[normal] whitespace-pre-wrap">{` SYNCED`}</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder8() {
  return (
    <div className="content-stretch flex items-center justify-between pb-[9px] relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.1)] border-b border-solid inset-0 pointer-events-none" />
      <Container32 />
      <BackgroundShadow4 />
    </div>
  );
}

function Lore() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px opacity-90 relative w-[316px]" data-name="Lore">
      <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[584.18%] left-0 max-w-none top-[-242.09%] w-full" src={imgLore} />
      </div>
    </div>
  );
}

function OverlayBorderShadow5() {
  return (
    <div className="bg-[rgba(255,255,255,0)] h-[83.14px] relative rounded-[4px] shrink-0 w-full" data-name="Overlay+Border+Shadow">
      <div className="content-stretch flex flex-col items-start justify-center overflow-clip p-px relative rounded-[inherit] size-full">
        <Lore />
        <div className="absolute bg-gradient-to-b from-[rgba(255,208,0,0)] inset-px to-[rgba(255,208,0,0.1)]" data-name="Gradient" />
      </div>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_20px_1px_rgba(0,0,0,0.5)]" />
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Container33() {
  return (
    <div className="h-[33.19px] overflow-clip relative shrink-0 w-full" data-name="Container">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[18px] left-0 not-italic text-[#ccc] text-[12px] text-shadow-[0px_1px_2px_rgba(0,0,0,0.8)] top-[17.5px] w-[315.85px] whitespace-pre-wrap">
        <p className="mb-0">Access the deep history and legends embedded in th…</p>
        <p>music matrix blockchain.</p>
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="h-[12px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col h-full items-start py-px relative">
        <div className="flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[10px] justify-center leading-[0] not-italic relative shrink-0 text-[#6ef3ff] text-[10px] w-[60px]">
          <p className="leading-[normal] whitespace-pre-wrap">DOCS: 1.2K</p>
        </div>
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="h-[12px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col h-full items-start py-px relative">
        <div className="flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[10px] justify-center leading-[0] not-italic relative shrink-0 text-[#6ef3ff] text-[10px] w-[54px]">
          <p className="leading-[normal] whitespace-pre-wrap">READ: 45%</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder9() {
  return (
    <div className="content-stretch flex items-start justify-between pt-[9px] relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.1)] border-dashed border-t inset-0 pointer-events-none" />
      <Container34 />
      <Container35 />
    </div>
  );
}

function Container31() {
  return (
    <div className="relative shrink-0 w-[350px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start p-[16px] relative w-full">
        <HorizontalBorder8 />
        <OverlayBorderShadow5 />
        <Container33 />
        <HorizontalBorder9 />
      </div>
    </div>
  );
}

function Card5IntegratedLore() {
  return (
    <div className="backdrop-blur-[12px] bg-[rgba(20,20,25,0.65)] relative rounded-[6px] shrink-0 w-full" data-name="Card 5: Integrated Lore">
      <div className="content-stretch flex flex-col items-start justify-center overflow-clip p-px relative rounded-[inherit] w-full">
        <div className="absolute bg-gradient-to-r from-[rgba(110,243,255,0)] h-[2px] left-px opacity-50 right-px to-[rgba(110,243,255,0)] top-px via-1/2 via-[#6ef3ff]" data-name="Horizontal Divider" />
        <Container31 />
      </div>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_20px_1px_rgba(255,208,0,0.05)]" />
      <div aria-hidden="true" className="absolute border border-[rgba(255,208,0,0.4)] border-solid inset-0 pointer-events-none rounded-[6px] shadow-[0px_10px_30px_-10px_rgba(0,0,0,0.8)]" />
    </div>
  );
}

function Container37() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start py-px relative">
        <div className="flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[12px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-shadow-[0px_2px_4px_rgba(0,0,0,0.5)] text-white tracking-[1px] uppercase w-[155.81px]">
          <p className="leading-[normal] whitespace-pre-wrap">Video Transmissions</p>
        </div>
      </div>
    </div>
  );
}

function Group7() {
  return (
    <div className="absolute bottom-1/4 left-[8.33%] right-[8.33%] top-1/4" data-name="Group">
      <div className="absolute inset-[-8.33%_-5%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.16667 5.83333">
          <g id="Group">
            <path d={svgPaths.p23fbc8c0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.833333" />
            <path d={svgPaths.p26144080} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.833333" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Svg11() {
  return (
    <div className="overflow-clip relative shrink-0 size-[10px]" data-name="SVG">
      <Group7 />
    </div>
  );
}

function IconifyIcon10() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[6px] top-[3px]" data-name="iconify-icon">
      <Svg11 />
    </div>
  );
}

function BackgroundShadow5() {
  return (
    <div className="bg-[#f05] h-[21px] relative rounded-[2px] shadow-[0px_0px_10px_0px_rgba(255,208,0,0.6)] shrink-0 w-[49.02px]" data-name="Background+Shadow">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <IconifyIcon10 />
        <div className="-translate-y-1/2 absolute flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[9px] justify-center leading-[0] left-[16px] not-italic text-[9px] text-white top-[12.5px] w-[27.02px]">
          <p className="leading-[normal] whitespace-pre-wrap">{` LIVE`}</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder10() {
  return (
    <div className="content-stretch flex items-center justify-between pb-[9px] relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.1)] border-b border-solid inset-0 pointer-events-none" />
      <Container37 />
      <BackgroundShadow5 />
    </div>
  );
}

function Transmission() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px opacity-90 relative w-[316px]" data-name="Transmission">
      <div className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 overflow-hidden pointer-events-none">
        <img alt="" className="absolute h-[222.54%] left-0 max-w-none top-[-61.27%] w-full" src={imgTransmission} />
      </div>
    </div>
  );
}

function OverlayBorderShadow6() {
  return (
    <div className="bg-[rgba(255,255,255,0)] h-[83.14px] relative rounded-[4px] shrink-0 w-full" data-name="Overlay+Border+Shadow">
      <div className="content-stretch flex flex-col items-start justify-center overflow-clip p-px relative rounded-[inherit] size-full">
        <Transmission />
        <div className="absolute bg-gradient-to-b from-[rgba(255,208,0,0)] inset-px to-[rgba(255,208,0,0.1)]" data-name="Gradient" />
      </div>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_20px_1px_rgba(0,0,0,0.5)]" />
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Container38() {
  return (
    <div className="h-[33.19px] overflow-clip relative shrink-0 w-full" data-name="Container">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[18px] left-0 not-italic text-[#ccc] text-[12px] text-shadow-[0px_1px_2px_rgba(0,0,0,0.8)] top-[17.5px] w-[313.42px] whitespace-pre-wrap">
        <p className="mb-0">Real-time holographic communication feeds from alli…</p>
        <p>nodes in the network.</p>
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="h-[12px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col h-full items-start py-px relative">
        <div className="flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[10px] justify-center leading-[0] not-italic relative shrink-0 text-[#6ef3ff] text-[10px] w-[48px]">
          <p className="leading-[normal] whitespace-pre-wrap">FEEDS: 3</p>
        </div>
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="h-[12px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col h-full items-start py-px relative">
        <div className="flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[10px] justify-center leading-[0] not-italic relative shrink-0 text-[#6ef3ff] text-[10px] w-[54px]">
          <p className="leading-[normal] whitespace-pre-wrap">QOS: HIGH</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder11() {
  return (
    <div className="content-stretch flex items-start justify-between pt-[9px] relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.1)] border-dashed border-t inset-0 pointer-events-none" />
      <Container39 />
      <Container40 />
    </div>
  );
}

function Container36() {
  return (
    <div className="relative shrink-0 w-[350px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start p-[16px] relative w-full">
        <HorizontalBorder10 />
        <OverlayBorderShadow6 />
        <Container38 />
        <HorizontalBorder11 />
      </div>
    </div>
  );
}

function Card6VideoTransmissions() {
  return (
    <div className="backdrop-blur-[12px] bg-[rgba(20,20,25,0.65)] relative rounded-[6px] shrink-0 w-full" data-name="Card 6: Video Transmissions">
      <div className="content-stretch flex flex-col items-start justify-center overflow-clip p-px relative rounded-[inherit] w-full">
        <div className="absolute bg-gradient-to-r from-[rgba(110,243,255,0)] h-[2px] left-px opacity-50 right-px to-[rgba(110,243,255,0)] top-px via-1/2 via-[#6ef3ff]" data-name="Horizontal Divider" />
        <Container36 />
      </div>
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_20px_1px_rgba(255,208,0,0.05)]" />
      <div aria-hidden="true" className="absolute border border-[rgba(255,208,0,0.4)] border-solid inset-0 pointer-events-none rounded-[6px] shadow-[0px_10px_30px_-10px_rgba(0,0,0,0.8)]" />
    </div>
  );
}

function RightColumn() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] h-full items-start overflow-clip p-[4px] relative shrink-0 w-[360px]" data-name="Right Column">
      <Card4VibeBlender />
      <Card5IntegratedLore />
      <Card6VideoTransmissions />
    </div>
  );
}

function MainGrid() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-start justify-center min-h-px min-w-px overflow-clip pb-[20px] relative w-full" data-name="Main Grid">
      <LeftColumn />
      <CenterColumn />
      <RightColumn />
    </div>
  );
}

function Paragraph() {
  return (
    <div className="content-stretch flex gap-[8px] items-start py-px relative self-stretch shrink-0" data-name="Paragraph">
      <div className="flex flex-col h-[10px] justify-center relative shrink-0 text-[#888] w-[48px]">
        <p className="leading-[normal] whitespace-pre-wrap">{`SERVER: `}</p>
      </div>
      <div className="flex flex-col h-[10px] justify-center relative shrink-0 text-white w-[54px]">
        <p className="leading-[normal] whitespace-pre-wrap">US-EAST-4</p>
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="content-stretch flex gap-[8px] items-start py-px relative self-stretch shrink-0" data-name="Paragraph">
      <div className="flex flex-col h-[10px] justify-center relative shrink-0 text-[#888] w-[48px]">
        <p className="leading-[normal] whitespace-pre-wrap">{`UPTIME: `}</p>
      </div>
      <div className="flex flex-col h-[10px] justify-center relative shrink-0 text-white w-[36px]">
        <p className="leading-[normal] whitespace-pre-wrap">99.99%</p>
      </div>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="content-stretch flex gap-[8px] items-start py-px relative self-stretch shrink-0" data-name="Paragraph">
      <div className="flex flex-col h-[10px] justify-center relative shrink-0 text-[#888] w-[48px]">
        <p className="leading-[normal] whitespace-pre-wrap">{`MEMORY: `}</p>
      </div>
      <div className="flex flex-col h-[10px] justify-center relative shrink-0 text-white w-[24px]">
        <p className="leading-[normal] whitespace-pre-wrap">64TB</p>
      </div>
    </div>
  );
}

function Container41() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex font-['Nimbus_Mono_PS:Bold',sans-serif] gap-[32px] items-start leading-[0] not-italic relative text-[10px]">
        <Paragraph />
        <Paragraph1 />
        <Paragraph2 />
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="content-stretch flex flex-col items-start pl-[8px] py-px relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Nimbus_Mono_PS:Bold',sans-serif] h-[10px] justify-center leading-[0] not-italic relative shrink-0 text-[10px] text-white w-[78px]">
        <p className="leading-[normal] whitespace-pre-wrap">v4.3.0-stable</p>
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative">
        <Container43 />
      </div>
    </div>
  );
}

function Footer() {
  return (
    <div className="bg-[#020202] h-[36px] relative shrink-0 w-full" data-name="Footer">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.1)] border-solid border-t inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pt-px px-[24px] relative size-full">
          <Container41 />
          <Container42 />
        </div>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="Container">
      <div className="content-stretch flex flex-col items-start px-[24px] relative size-full">
        <HeaderMargin />
        <MainGrid />
        <Footer />
      </div>
    </div>
  );
}

export default function Background() {
  return (
    <div className="bg-[#05060a] content-stretch flex flex-col items-start justify-center relative size-full" data-name="Background">
      <div className="absolute inset-0" data-name="Gradient" style={{ backgroundImage: "url(\'data:image/svg+xml;utf8,<svg viewBox=\\'0 0 1440 900\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'1\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(84.906 0 0 84.906 720 450)\\'><stop stop-color=\\'rgba(255,208,0,0.03)\\' offset=\\'0\\'/><stop stop-color=\\'rgba(255,208,0,0)\\' offset=\\'0.6\\'/></radialGradient></defs></svg>\'), linear-gradient(rgba(255, 255, 255, 0.02) 2.5%, rgba(255, 255, 255, 0) 2.5%), linear-gradient(90deg, rgba(255, 255, 255, 0.02) 2.5%, rgba(255, 255, 255, 0) 2.5%)" }} />
      <div className="absolute inset-0" data-name="Gradient" style={{ backgroundImage: "url(\'data:image/svg+xml;utf8,<svg viewBox=\\'0 0 1440 900\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'1\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(84.906 0 0 84.906 720 450)\\'><stop stop-color=\\'rgba(3,3,4,0)\\' offset=\\'0\\'/><stop stop-color=\\'rgba(3,3,4,1)\\' offset=\\'0.9\\'/></radialGradient></defs></svg>\')" }} />
      <Container />
    </div>
  );
}