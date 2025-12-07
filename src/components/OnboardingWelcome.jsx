export default function OnboardingWelcome() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-[#f8f8fc] justify-between group/design-root overflow-x-hidden">
      <div>
        <div className="@container">
          <div className="@[480px]:px-4 @[480px]:py-3">
            <div
              className="w-full bg-center bg-no-repeat bg-cover flex flex-col justify-end overflow-hidden bg-[#f8f8fc] @[480px]:rounded-xl min-h-80"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCczthQ5jLbl0ubdZfvK1cdTCQDxzXzC1YSEcZOUhrRGc_gd-HitHMCyxV-ef5qktlo3WJEDRZSGePP4o0wVfCFBjyAz1JOpdS9jVwKaP4pTUoDGULjz0ZAgjjZ6w63rxK1NDghhK5jDZ9-0X-o5hy-Qvqu9Lbf6vZqcIQZAtwfb6SJIYmtf9edQ_kH6veJl_NjcC9PoSUISzJ85q0VDU6KxMAfVJD-LpresA6_2GtltTGJ1zUs_SEwmqvKvVntBuPnF28vY7uj_yg")',
              }}
            ></div>
          </div>
        </div>
        <h3 className="text-[#0f0e1b] tracking-light text-2xl font-bold leading-tight px-4 text-center pb-2 pt-5">
          Kiralika'ya Hoş Geldiniz!
        </h3>
        <p className="text-[#0f0e1b] text-base font-normal leading-normal pb-3 pt-1 px-4 text-center">
          Kiralika'da yaptığınız tüm ödemeler, Türkiye'nin önde gelen ödeme kuruluşu iyzico tarafından güvenle korunur.
        </p>
        <div className="flex w-full flex-row items-center justify-center gap-3 py-5">
          <div className="h-2 w-2 rounded-full bg-[#d1d0e7]"></div>
          <div className="h-2 w-2 rounded-full bg-[#d1d0e7]"></div>
          <div className="h-2 w-2 rounded-full bg-[#5348ea]"></div>
        </div>
      </div>
      <div>
        <div className="flex px-4 py-3">
          <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 px-5 flex-1 bg-[#5348ea] text-[#f8f8fc] text-base font-bold leading-normal tracking-[0.015em]">
            <span className="truncate">Başlayalım</span>
          </button>
        </div>
        <div className="h-5 bg-[#f8f8fc]"></div>
      </div>
    </div>
  );
}
