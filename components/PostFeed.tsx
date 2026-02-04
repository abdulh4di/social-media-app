"use client";
import React, { useEffect, useState } from "react";
import PostInput from "./PostInput";
import Post, { PostHeader } from "./Post";
import {
  collection,
  DocumentData,
  onSnapshot,
  orderBy,
  query,
  QueryDocumentSnapshot,
} from "firebase/firestore";
import { db } from "@/firebase";
import { useDispatch } from "react-redux";
import { closeLoadingScreen } from "@/redux/slices/loadingSlice";

export default function PostFeed() {
  const [posts, seetPosts] = useState<QueryDocumentSnapshot<DocumentData, DocumentData>[]>([]);
  const dispatch = useDispatch()
  useEffect(() => {
    const q = query(collection(db, "posts"), orderBy("timestamp", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const snapshotDocs = snapshot.docs;

      seetPosts(snapshotDocs);

      dispatch(closeLoadingScreen())
    });

    return unsubscribe;
  }, []);

  return (
    <div className="flex-grow  max-w-2xl border-x border-gray-300">
      <div
        className="py-4 px-3 text-lg sm:text-xl stciky top-0 z-50 bg-white bg-opacity-80 
      backdrop-blur-sm font-bold border-b border-gray-300"
      >
        Home
      </div>
      <PostInput />

      {posts.map((post) => (
        <Post key={post.id} data={post.data()} id={post.id} />
      ))}
    </div>
  );
}
