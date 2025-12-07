export default function OnboardingEarnIncome() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-[#f8f8fc] justify-between group/design-root overflow-x-hidden">
      <div>
        <div className="@container">
          <div className="@[480px]:px-4 @[480px]:py-3">
            <div
              className="w-full bg-center bg-no-repeat bg-cover flex flex-col justify-end overflow-hidden bg-[#f8f8fc] @[480px]:rounded-xl min-h-80"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDBtdkm5ZXri84kQBnwzq0sFDL8NlRRjHt5JwPYzm9oXf7tEFN2WpBtIzXsPG2t1awBmhq3eGbv2rCwtL1Yuko6pYQ-JCrkCDYbG5S3_tgd6hIQybBTm_0id79XDLOmMaxieRFMx2VeZ4PMupFfC6uvRglMqUlEKabUHdcWfON6zynrI_hTOFegYgJqbEfniMUjBmN2cIWQMT2czhEv97QCk9Oe-iTwZLnho64vVsFEdbtxsx95zvhxQILAx6fn6J-0z5OH1fzHDXc")',
              }}
            ></div>
          </div>
        </div>
        <h2 className="text-[#0f0e1b] tracking-light text-[28px] font-bold leading-tight px-4 text-center pb-3 pt-5">
          Eşyalarını kiraya ver, gelir elde et.
        </h2>
        <p className="text-[#0f0e1b] text-base font-normal leading-normal pb-3 pt-1 px-4 text-center">
          Kiralika ile kullanmadığın eşyalarını kiraya vererek gelir elde edebilirsin.
        </p>
        <div className="flex w-full flex-row items-center justify-center gap-3 py-5">
          <div className="h-2 w-2 rounded-full bg-[#5348ea]"></div>
          <div className="h-2 w-2 rounded-full bg-[#d1d0e7]"></div>
          <div className="h-2 w-2 rounded-full bg-[#d1d0e7]"></div>
        </div>
      </div>
      <div>
        <div className="flex px-4 py-3">
          <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-5 flex-1 bg-[#5348ea] text-[#f8f8fc] text-base font-bold leading-normal tracking-[0.015em]">
            <span className="truncate">Devam Et</span>
          </button>
        </div>
        <div className="h-5 bg-[#f8f8fc]"></div>
      </div>
    </div>
  );
}
