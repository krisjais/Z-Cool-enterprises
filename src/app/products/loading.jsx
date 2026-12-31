import React from 'react';
import Container from '@/components/ui/Container';

export default function CatalogLoading() {
  return (
    <div
      className="bg-[#F8F8F6] min-h-screen text-[#0F172A] pt-6 pb-14 sm:pt-8 sm:pb-16"
      role="status"
      aria-busy="true"
      aria-label="Loading compressor catalogue"
    >
      <Container>
        <div className="space-y-8 animate-pulse">
          {/* Header Skeleton */}
          <div className="border-b border-stone-200 pb-6 space-y-2.5">
            <div className="h-3.5 w-48 bg-slate-200 rounded" />
            <div className="h-8 sm:h-10 w-64 sm:w-96 bg-slate-300/80 rounded" />
            <div className="h-4 w-full max-w-xl bg-slate-200 rounded" />
          </div>

          {/* Search & Filter Bar Skeleton */}
          <div className="bg-white border border-stone-200 rounded-xl p-4 sm:p-5 shadow-xs space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              <div className="sm:col-span-8 h-[44px] bg-stone-100 border border-stone-200 rounded-lg" />
              <div className="sm:col-span-4 h-[44px] bg-stone-100 border border-stone-200 rounded-lg" />
            </div>
            <div className="pt-2 border-t border-stone-100 flex flex-wrap gap-2">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-[38px] w-24 sm:w-28 bg-stone-100 rounded-lg" />
              ))}
              <div className="h-[38px] w-32 bg-stone-100 rounded-lg ml-auto" />
            </div>
          </div>

          {/* Results Status Bar Skeleton */}
          <div className="px-1">
            <div className="h-3.5 w-48 bg-slate-200 rounded" />
          </div>

          {/* Product Cards Grid Skeleton (matches ProductCatalogView 1/2/3 cols & ProductCard heights) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="flex flex-col h-full bg-white border border-slate-200/90 rounded-xl overflow-hidden"
              >
                {/* Header bar */}
                <div className="px-3.5 sm:px-4 py-2.5 bg-[#FAF9F6] border-b border-slate-200/80 flex items-center justify-between gap-2">
                  <div className="h-3.5 w-20 bg-slate-200 rounded" />
                  <div className="h-4 w-28 bg-slate-200/80 rounded" />
                </div>

                {/* Image stage (matches h-44 sm:h-48) */}
                <div className="h-44 sm:h-48 bg-[#FBFBFA] p-3 flex flex-col items-center justify-center">
                  <div className="h-[140px] w-28 bg-slate-200/70 rounded-lg" />
                </div>

                {/* Disclaimer bar */}
                <div className="px-3 py-2 bg-stone-50 border-t border-b border-stone-200 flex justify-center">
                  <div className="h-3 w-48 bg-stone-200 rounded" />
                </div>

                {/* Content & specs */}
                <div className="p-4 sm:p-5 flex flex-col flex-grow justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="h-3 w-28 bg-sky-100 rounded" />
                    <div className="h-4 w-full bg-slate-200 rounded" />
                    <div className="h-4 w-3/4 bg-slate-200 rounded" />
                    <div className="h-3 w-5/6 bg-slate-100 rounded pt-1" />
                  </div>

                  {/* Spec rows */}
                  <div className="pt-3 border-t border-stone-100 space-y-2">
                    <div className="flex justify-between gap-4">
                      <div className="h-3 w-16 bg-slate-100 rounded" />
                      <div className="h-3 w-24 bg-slate-200 rounded" />
                    </div>
                    <div className="flex justify-between gap-4">
                      <div className="h-3 w-20 bg-slate-100 rounded" />
                      <div className="h-3 w-28 bg-slate-200 rounded" />
                    </div>
                    <div className="flex justify-between gap-4">
                      <div className="h-3 w-16 bg-slate-100 rounded" />
                      <div className="h-3 w-20 bg-slate-200 rounded" />
                    </div>
                  </div>

                  {/* Document badge */}
                  <div className="pt-1">
                    <div className="h-5 w-36 bg-slate-100 border border-slate-200 rounded" />
                  </div>

                  {/* Action buttons */}
                  <div className="pt-3 border-t border-slate-200/80 grid grid-cols-2 gap-2 mt-auto">
                    <div className="min-h-[42px] bg-white border border-slate-200 rounded-md" />
                    <div className="min-h-[42px] bg-[#0E4B75]/20 rounded-md" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
