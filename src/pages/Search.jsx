export default function Search() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-[#f8f8fc] justify-between group/design-root overflow-x-hidden">
      <div>
        <div className="flex items-center bg-[#f8f8fc] p-4 pb-2 justify-between">
          <div className="text-[#0f0e1b] flex size-12 shrink-0 items-center" data-icon="ArrowLeft" data-size="24px" data-weight="regular">
            <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
              <path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"></path>
            </svg>
          </div>
          <h2 className="text-[#0f0e1b] text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center pr-12">Ara</h2>
        </div>
        <div className="px-4 py-3">
          <label className="flex flex-col min-w-40 h-12 w-full">
            <div className="flex w-full flex-1 items-stretch rounded-xl h-full">
              <div
                className="text-[#534e97] flex border-none bg-[#e8e7f3] items-center justify-center pl-4 rounded-l-xl border-r-0"
                data-icon="MagnifyingGlass"
                data-size="24px"
                data-weight="regular"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                  <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"></path>
                </svg>
              </div>
              <input
                className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-[#0f0e1b] focus:outline-0 focus:ring-0 border-none bg-[#e8e7f3] focus:border-none h-full placeholder:text-[#534e97] px-4 rounded-r-none border-r-0 pr-2 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal"
                value="Bisiklet"
              />
              <div className="flex items-center justify-center rounded-r-xl border-l-0 border-none bg-[#e8e7f3] pr-2 pr-4">
                <button
                  className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl bg-transparent text-[#0f0e1b] gap-2 text-base font-bold leading-normal tracking-[0.015em] h-auto min-w-0 px-0"
                >
                  <div className="text-[#534e97]" data-icon="XCircle" data-size="24px" data-weight="regular">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                      <path
                        d="M165.66,101.66,139.31,128l26.35,26.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"
                      ></path>
                    </svg>
                  </div>
                </button>
              </div>
            </div>
          </label>
        </div>
        <div className="pb-3">
          <div className="flex border-b border-[#d1d0e7] px-4 gap-8">
            <a className="flex flex-col items-center justify-center border-b-[3px] border-b-[#5348ea] text-[#0f0e1b] pb-[13px] pt-4" href="#">
              <p className="text-[#0f0e1b] text-sm font-bold leading-normal tracking-[0.015em]">Yakınımdakiler</p>
            </a>
            <a className="flex flex-col items-center justify-center border-b-[3px] border-b-transparent text-[#534e97] pb-[13px] pt-4" href="#">
              <p className="text-[#534e97] text-sm font-bold leading-normal tracking-[0.015em]">En Ucuz</p>
            </a>
            <a className="flex flex-col items-center justify-center border-b-[3px] border-b-transparent text-[#534e97] pb-[13px] pt-4" href="#">
              <p className="text-[#534e97] text-sm font-bold leading-normal tracking-[0.015em]">En Yeni</p>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
