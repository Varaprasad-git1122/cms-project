import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Page, NavPage, Section } from "@/types/content";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

const baseQuery = fetchBaseQuery({
  baseUrl: API_BASE_URL,
  credentials: "include",
});

interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery,
  tagTypes: ["Page", "PublicPage", "Auth"],
  endpoints: (builder) => ({
    login: builder.mutation<{ user: User }, { email: string; password: string }>({
      query: (body) => ({ url: "/auth/login", method: "POST", body }),
      invalidatesTags: ["Auth"],
    }),
    logout: builder.mutation<{ message: string }, void>({
      query: () => ({ url: "/auth/logout", method: "POST" }),
      invalidatesTags: ["Auth"],
    }),
    getMe: builder.query<{ user: User }, void>({
      query: () => "/auth/me",
      providesTags: ["Auth"],
    }),
    getPublicPages: builder.query<{ pages: NavPage[] }, void>({
      query: () => "/public/pages",
      providesTags: ["PublicPage"],
    }),
    getPublicPageBySlug: builder.query<{ page: Page }, string>({
      query: (slug) => `/public/pages/${slug}`,
      providesTags: (result, error, slug) => [{ type: "PublicPage", id: slug }],
    }),
    getAdminPages: builder.query<{ pages: Page[] }, void>({
      query: () => "/pages",
      providesTags: ["Page"],
    }),
    getAdminPage: builder.query<{ page: Page }, string>({
      query: (id) => `/pages/${id}`,
      providesTags: (result, error, id) => [{ type: "Page", id }],
    }),
    createPage: builder.mutation<{ page: Page }, Partial<Page>>({
      query: (body) => ({ url: "/pages", method: "POST", body }),
      invalidatesTags: ["Page", "PublicPage"],
    }),
    updatePage: builder.mutation<{ page: Page }, { id: string; data: Partial<Page> }>({
      query: ({ id, data }) => ({ url: `/pages/${id}`, method: "PATCH", body: data }),
      invalidatesTags: ["Page", "PublicPage"],
    }),
    deletePage: builder.mutation<void, string>({
      query: (id) => ({ url: `/pages/${id}`, method: "DELETE" }),
      invalidatesTags: ["Page", "PublicPage"],
    }),
    createSection: builder.mutation<{ section: Section }, { pageId: string; data: Partial<Section> }>({
      query: ({ pageId, data }) => ({ url: `/pages/${pageId}/sections`, method: "POST", body: data }),
      invalidatesTags: (result, error, { pageId }) => [{ type: "Page", id: pageId }],
    }),
    updateSection: builder.mutation<{ section: Section }, { pageId: string; sectionId: string; data: Partial<Section> }>({
      query: ({ pageId, sectionId, data }) => ({
        url: `/pages/${pageId}/sections/${sectionId}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: (result, error, { pageId }) => [{ type: "Page", id: pageId }],
    }),
    deleteSection: builder.mutation<void, { pageId: string; sectionId: string }>({
      query: ({ pageId, sectionId }) => ({
        url: `/pages/${pageId}/sections/${sectionId}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, { pageId }) => [{ type: "Page", id: pageId }],
    }),
  }),
});

export const {
  useLoginMutation,
  useLogoutMutation,
  useGetMeQuery,
  useGetPublicPagesQuery,
  useGetPublicPageBySlugQuery,
  useGetAdminPagesQuery,
  useGetAdminPageQuery,
  useCreatePageMutation,
  useUpdatePageMutation,
  useDeletePageMutation,
  useCreateSectionMutation,
  useUpdateSectionMutation,
  useDeleteSectionMutation,
} = apiSlice;