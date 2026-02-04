import { EllipsisHorizontalIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import React from "react";

export default function Widgets() {
  return (
    <div className="p-3 hidden lg:flex flex-col space-y-4 w-[400px] pl-10">
      <div className="bg-[#EFF3F4] text-[#89959D] flex h-[44px] items-center space-x-3 rounded-full pl-5">
        <MagnifyingGlassIcon className="w-[20] h-[20px]" />
        <input type="text" placeholder="Search Busy Bee" className="bg-transparent outline-none" />
      </div>

      <div className="bg-[#EFF3F4] rounded-xl p-3">
        <h1 className="text-xl font-bold mb-2">What's Happening</h1>

        <div className="flex flex-col py-3 space-y-0.5">
          <div className="flex justify-between text-[#536471] text-[13px]">
            <span>Trending in Newcastle</span>
            <EllipsisHorizontalIcon className="w-[20px]" />
          </div>

          <span className="font-bold text-sm">#ReactJS</span>

          <span className="text-[#536471] text-xs">240k Bumbles</span>
        </div>
        <div className="flex flex-col py-3 space-y-0.5">
          <div className="flex justify-between text-[#536471] text-[13px]">
            <span>Trending in America</span>
            <EllipsisHorizontalIcon className="w-[20px]" />
          </div>

          <span className="font-bold text-sm">#LA</span>

          <span className="text-[#536471] text-xs">29k Bumbles</span>
        </div>
        <div className="flex flex-col py-3 space-y-0.5">
          <div className="flex justify-between text-[#536471] text-[13px]">
            <span>Trending in London</span>
            <EllipsisHorizontalIcon className="w-[20px]" />
          </div>

          <span className="font-bold text-sm">#ChelseaFC</span>

          <span className="text-[#536471] text-xs">1m Bumbles</span>
        </div>
        <div className="flex flex-col py-3 space-y-0.5">
          <div className="flex justify-between text-[#536471] text-[13px]">
            <span>Trending in Saudi</span>
            <EllipsisHorizontalIcon className="w-[20px]" />
          </div>

          <span className="font-bold text-sm">#NUFC</span>

          <span className="text-[#536471] text-xs">600k Bumbles</span>
        </div>
      </div>

      <div className="bg-[#EFF3F4] rounded-xl p-3">
        <h1 className="text-xl font-bold mb-2">Who to Follow</h1>

        <div className="flex justify-between items-center py-3">
          <div className="flex space-x-3 items-center">
            <Image
              alt="Profile Picture of Abdul Hadi"
              src={"/assets/abdul.png"}
              width={56}
              height={56}
              className="w-14 h-14 rounded-full"
            />

            <div className="flex flex-col text-sm">
              <span className="font-bold">Abdul Hadi</span>
              <span>@abdulhadi94</span>
            </div>
          </div>

          <button className="bg-black text-white w-[72px] h-[40px] text-sm rounded-full">Follow</button>
        </div>
        <div className="flex justify-between items-center py-3">
          <div className="flex space-x-3 items-center">
            <Image
              alt="Profile Picture of Cristiano"
              src={"/assets/cristiano.png"}
              width={56}
              height={56}
              className="w-14 h-14 rounded-full"
            />

            <div className="flex flex-col text-sm">
              <span className="font-bold">Cristiano Ronaldo</span>
              <span>@Cristiano</span>
            </div>
          </div>

          <button className="bg-black text-white w-[72px] h-[40px] text-sm rounded-full">Follow</button>
        </div>
        <div className="flex justify-between items-center py-3">
          <div className="flex space-x-3 items-center">
            <Image
              alt="Profile Picture of Lampard"
              src={"/assets/lampard.png"}
              width={56}
              height={56}
              className="w-14 h-14 rounded-full"
            />

            <div className="flex flex-col text-sm">
              <span className="font-bold">Frank Lampard</span>
              <span>@franklampard</span>
            </div>
          </div>

          <button className="bg-black text-white w-[72px] h-[40px] text-sm rounded-full">Follow</button>
        </div>
      </div>
    </div>
  );
}
