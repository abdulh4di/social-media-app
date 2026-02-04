"use client";

import { auth } from "@/firebase";
import { closeLogInModal, closeSignUpModal } from "@/redux/slices/modalSlice";
import { signOutUser } from "@/redux/slices/userSlice";
import { AppDispatch, RootState } from "@/redux/store";
import { Popover } from "@mui/material";
import { signOut } from "firebase/auth";
import Image from "next/image";
import { MouseEvent, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function LogOutModal() {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const dispatch: AppDispatch = useDispatch();
  const user = useSelector((state: RootState) => state.user);

  async function handleSignOut() {
    await signOut(auth);

    dispatch(signOutUser());

    dispatch(closeSignUpModal())
    dispatch(closeLogInModal())
  }

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <div
        onClick={handleClick}
        className="absolute bottom-3 flex items-center justify-start space-x-2 xl:p-3 xl:pr-6 rounded-full transition hover:bg-gray-500 hover:bg-opacity-10 cursor-pointer w-fit xl:w-[240px]"
      >
        <Image
          src={"/assets/profile-pic.png"}
          height={36}
          width={36}
          alt="Profile Picture"
          className="w-9 h-9"
        />
        <div className="hidden flex-col text-sm xl:flex max-w-40">
          <span className="font-bold whitespace-nowrap text-ellipsis overflow-hidden">{user.name}</span>
          <span className="text-gray-500 whitespace-nowrap text-ellipsis overflow-hidden">@{user.username}</span>
        </div>
      </div>

      <Popover
        open={Boolean(anchorEl)}
        onClose={handleClose}
        anchorEl={anchorEl}
        disableEnforceFocus
        anchorOrigin={{
          vertical: "center",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "center",
          horizontal: "left",
        }}
        slotProps={{
          paper: {
            sx: {
              borderRadius: "8px",
            },
          },
        }}
      >
        <button
          onClick={() => {
            handleSignOut();
            handleClose();
          }}
          className="hidden sm:flex items-center justify-center w-[300px] h-[60px] rounded-[8px] shadow-md text-sm font-bold hover:bg-gray-500 hover:bg-opacity-10 transition cursor-pointer outline-none"
        >
          Log out @{user.username}
        </button>
      </Popover>
    </>
  );
}
