export default function OnboardingRent() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-[#f8f8fc] justify-between group/design-root overflow-x-hidden">
      <div>
        <div className="@container">
          <div className="@[480px]:px-4 @[480px]:py-3">
            <div
              className="w-full bg-center bg-no-repeat bg-cover flex flex-col justify-end overflow-hidden bg-[#f8f8fc] @[480px]:rounded-xl min-h-80"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBmxgihK_qAQbWW1x-jAD-SGqvH2p5QXgNhjK3hBUGsj3WZl_qWKZdN2thHRSG48g5hjAKnJutV5-GSZ5l335-ZVbAEeM_0fUwO3byBCGzxejvJu5UKFX27pq4628jnR2u7eAjj1vsvGIQLibdHDBvOetJZPuTro2f_o_ZoavDqdZaFvreKzotZ9_Qo9ZotvlI7QuJC8Mu6kHrAKNLC5LgYySRWHB1lzf2qAoRdvub-Enz95CwnmYtsEXLOVdOxLzJSnSiCATtubfU")',
              }}
            ></div>
          </div>
        </div>
        <h3 className="text-[#0f0e1b] tracking-light text-2xl font-bold leading-tight px-4 text-center pb-2 pt-5">
          İhtiyacın olanı saatlik veya günlük kirala.
        </h3>
        <p className="text-[#0f0e1b] text-base font-normal leading-normal pb-3 pt-1 px-4 text-center">
          Kiralika ile ihtiyacın olan her şeyi kolayca kiralayabilirsin. Saatlik veya günlük kiralama seçenekleriyle esnekliğin tadını çıkar.
        </p>
        <div className="flex w-full flex-row items-center justify-center gap-3 py-5">
          <div className="h-2 w-2 rounded-full bg-[#d1d0e7]"></div>
          <div className="h-2 w-2 rounded-full bg-[#5348ea]"></div>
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
