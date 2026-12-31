import React from 'react';
import Container from '@/components/ui/Container';

export default function ProductDetailLoading() {
  return (
    <div
      className="bg-[#F8F8F6] min-h-screen text-[#0F172A] pt-5 pb-20 sm:pt-8 sm:pb-16"
      role="status"
      aria-busy="true"
      aria-label="Loading compressor details"
    >
      <Container>
        <div className="animate-pulse space-y-6 sm:space-y-8">
          {/* Top Breadcrumb Bar Skeleton */}
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <div className="h-4 w-36 bg-slate-200 rounded" />
            <div className="h-4 w-20 bg-slate-200 rounded" />
          </div>

          {/* Main Product Split Layout Skeleton */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            {/* Left: Image Gallery Skeleton */}
            <div className="lg:col-span-5 space-y-3">
              <div className="bg-white border border-slate-200/90 rounded-xl p-4 sm:p-6">
                <div className="aspect-square max-h-[340px] mx-auto bg-slate-100 rounded-lg flex items-center justify-center">
                  <div className="h-48 w-32 bg-slate-200/80 rounded-lg" />
                </div>
                <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
                  <div className="flex gap-2">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="h-8 w-10 bg-slate-200 rounded" />
                    ))}
                  </div>
                  <div className="h-8 w-20 bg-slate-200 rounded" />
                </div>
              </div>
              <div className="h-11 bg-slate-100 border border-slate-200/80 rounded-lg" />
            </div>

            {/* Right: Title, Key Specs, CTAs & Datasheet Skeleton */}
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-2.5">
                <div className="flex gap-2">
                  <div className="h-5 w-24 bg-slate-200 rounded" />
                  <div className="h-5 w-32 bg-slate-200/80 rounded" />
                </div>
                <div className="h-8 sm:h-10 w-4/5 bg-slate-300/80 rounded" />
                <div className="h-6 w-44 bg-sky-100 rounded" />
                <div className="space-y-2 pt-2">
                  <div className="h-4 w-full bg-slate-200 rounded" />
                  <div className="h-4 w-5/6 bg-slate-200 rounded" />
                </div>
              </div>

              {/* Key Specs Grid Skeleton */}
              <div className="bg-white border border-slate-200/90 rounded-xl p-4 sm:p-5">
                <div className="h-3.5 w-48 bg-slate-200 rounded mb-4" />
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="p-3 rounded-lg bg-[#F8F8F6] space-y-1.5">
                      <div className="h-3 w-16 bg-slate-200 rounded" />
                      <div className="h-4 w-28 bg-slate-300/70 rounded" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Primary CTA Row Skeleton */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="h-12 bg-[#0E4B75]/20 rounded-lg" />
                <div className="h-12 bg-emerald-100 rounded-lg" />
              </div>

              {/* Datasheet Card Skeleton */}
              <div className="bg-white border border-slate-200/90 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="h-4 w-52 bg-slate-200 rounded" />
                  <div className="h-3 w-64 max-w-full bg-slate-100 rounded" />
                </div>
                <div className="h-10 w-36 bg-slate-200 rounded-md shrink-0" />
              </div>
            </div>
          </div>

          {/* Specifications Table Skeleton */}
          <div className="bg-white border border-slate-200/90 rounded-xl p-4 sm:p-6 space-y-3">
            <div className="h-5 w-64 bg-slate-200 rounded mb-4" />
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-4 py-2.5 border-b border-slate-100 last:border-b-0"
              >
                <div className="h-3.5 w-36 bg-slate-100 rounded" />
                <div className="h-3.5 w-48 bg-slate-200 rounded" />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
