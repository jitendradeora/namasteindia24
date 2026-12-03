module.exports=[83345,e=>{"use strict";var t=e.i(47909),r=e.i(74017),a=e.i(96250),o=e.i(59756),n=e.i(61916),i=e.i(74677),l=e.i(69741),s=e.i(16795),c=e.i(87718),u=e.i(95169),p=e.i(47587),g=e.i(66012),h=e.i(70101),y=e.i(26937),d=e.i(10372),m=e.i(93695),w=e.i(9580);e.i(52474);var f=e.i(220);let b=new t.AppRouteRouteModule({definition:{kind:r.f.APP_ROUTE,page:"/sitemap.xml/route",pathname:"/sitemap.xml",filename:"sitemap--route-entry",bundlePath:""},distDir:".next-deploy",relativeProjectDir:"",resolvedPagePath:"[project]/src/app/sitemap--route-entry.js",nextConfigOutput:"standalone",userland:()=>e.r(87576),...{}}),{workAsyncStorage:x,workUnitAsyncStorage:T,serverHooks:C}=b;async function P(e,t,r){r.requestMeta&&(0,o.R)(e,r.requestMeta),b.isDev&&(0,o.i)(e,"devRequestTimingInternalsEnd",process.hrtime.bigint());let a="/sitemap.xml/route";a=a.replace(/\/index$/,"")||"/";let{instrumentation:i}=await b.ensureInstrumentation(e,{deferSpans:!0});return b.traceRequest(e,{tracer:(0,n.v)(),spanName:`${e.method||"GET"} ${a}`,httpTarget:e.url,instrumentation:i},(o,n)=>v(e,t,r,a,!1,o,n))}async function v(e,t,a,x,T,C,P){let v=await b.prepare(e,t,{srcPage:x,multiZoneDraftMode:T});if(!v)return t.statusCode=400,t.end("Bad Request"),null==a.waitUntil||a.waitUntil.call(a,Promise.resolve()),null;let{buildId:U,deploymentId:S,params:q,nextConfig:R,parsedUrl:$,isDraftMode:E,prerenderManifest:I,routerServerContext:A,isOnDemandRevalidate:F,revalidateOnlyGenerated:L,resolvedPathname:k,clientReferenceManifest:D,serverActionsManifest:N,previewProps:M}=v,W=(0,l.f)(x),O=!!I.routes[k]&&(b.isDev||(0,w.f)(k,b.cacheOwner,I.routes[k])),j=!!(I.dynamicRoutes[W]||O),G=async()=>((null==A?void 0:A.render404)?await A.render404(e,t,$,!1):t.end("This page could not be found"),null);if(j&&!E){let e=I.dynamicRoutes[W];if(e&&!1===e.fallback&&!O){if(R.adapterPath)return await G();throw new m.NoFallbackError}}let H=null;!j||b.isDev||E||(H="/index"===(H=k)?"/":H),N&&D&&(0,i.f)({page:x,clientReferenceManifest:D,serverActionsManifest:N});let _=e.method||"GET",B=(0,n.v)(),K=!!(null==A?void 0:A.isWrappedByNextServer),J=!!(0,o.w)(e,"minimalMode"),Q=(0,o.w)(e,"incrementalCache")||await b.getIncrementalCache(e,R,M,I,J);null==Q||Q.resetRequestCache(),globalThis.__incrementalCache=Q;let z={params:q,previewProps:M,renderOpts:{experimental:{authInterrupts:!!R.experimental.authInterrupts,useCacheTimeout:R.experimental.useCacheTimeout,durableUseCacheEntries:!!R.experimental.durableUseCacheEntries},cacheComponents:!!R.cacheComponents,validationLevel:R.experimental.instantInsights.validationLevel,isDraftMode:E,incrementalCache:Q,hmrRefreshHash:(0,o.w)(e,"hmrRefreshHash"),cacheLifeProfiles:R.cacheLife,staticPageGenerationTimeout:R.staticPageGenerationTimeout,waitUntil:a.waitUntil,onClose:e=>{t.on("close",e)},onAfterTaskError:void 0},sharedContext:{buildId:U,deploymentId:S}},V=new s.x(e),X=new s.e(t),Y=c.k.fromNodeNextRequest(V,(0,c.t)(t)),Z=async({previousCacheEntry:r})=>{try{if(!J&&F&&L&&!r)return t.statusCode=404,t.setHeader("x-nextjs-cache","REVALIDATED"),t.end("This page could not be found"),null;let o=null===H?await b.handle(Y,z):await b.prerender(Y,z);e.fetchMetrics=z.renderOpts.fetchMetrics;let n=z.renderOpts.pendingWaitUntil;n&&a.waitUntil&&(a.waitUntil(n),n=void 0);let i=z.renderOpts.collectedTags;if(!j)return await (0,g.f)(V,X,o,n),null;{let e=await o.blob(),t=(0,h.S)(o.headers);i&&(t[d.M]=i),!t["content-type"]&&e.type&&(t["content-type"]=e.type);let r=void 0!==z.renderOpts.collectedRevalidate&&!(z.renderOpts.collectedRevalidate>=d.Q)&&z.renderOpts.collectedRevalidate,a=void 0===z.renderOpts.collectedExpire||z.renderOpts.collectedExpire>=d.Q?!1!==r&&r>0?R.expireTime:void 0:z.renderOpts.collectedExpire;return{value:{kind:f.x.APP_ROUTE,status:o.status,body:Buffer.from(await e.arrayBuffer()),headers:t},cacheControl:{revalidate:r,expire:a}}}}catch(t){throw(null==r?void 0:r.isStale)&&await b.onRequestError(e,t,{routerKind:"App Router",routePath:x,routeType:"route",revalidateReason:(0,p.f)({isStaticGeneration:null!==H,isOnDemandRevalidate:F})},!1,A),t}},ee=async o=>{try{var i,l;let o=await b.handleResponse({req:e,nextConfig:R,cacheKey:H,routeKind:r.f.APP_ROUTE,isFallback:!1,previewProps:M,prerenderManifest:I,isRoutePPREnabled:!1,isOnDemandRevalidate:F,revalidateOnlyGenerated:L,responseGenerator:Z,waitUntil:a.waitUntil,isMinimalMode:J});if(null!==o&&"error"in o)throw o.error;if(!j)return;if((null==o||null==(i=o.value)?void 0:i.kind)!==f.x.APP_ROUTE)throw Error(`Invariant: app-route received invalid cache entry ${null==o||null==(l=o.value)?void 0:l.kind}`);J||t.setHeader("x-nextjs-cache",F?"REVALIDATED":o.isMiss?"MISS":o.isStale?"STALE":"HIT"),E&&t.setHeader("Cache-Control","private, no-cache, no-store, max-age=0, must-revalidate");let n=(0,h.G)(o.value.headers);J&&j||n.delete(d.M),!o.cacheControl||t.getHeader("Cache-Control")||n.get("Cache-Control")||n.set("Cache-Control",(0,y.f)(o.cacheControl)),await (0,g.f)(V,X,new Response(o.value.body,{headers:n,status:o.value.status||200}));return}catch(r){if(r instanceof m.NoFallbackError||await b.onRequestError(e,r,{routerKind:"App Router",routePath:W,routeType:"route",revalidateReason:(0,p.f)({isStaticGeneration:null!==H,isOnDemandRevalidate:F})},!1,A),j)throw r;if(t.headersSent){if(o){let e=r instanceof Error?r:Error("Unknown app route error");o.recordException(e),o.setStatus({code:n.J.ERROR,message:e.message}),o.setAttribute("error.type",e.name)}t.writableEnded||t.destroyed||t.end()}else await (0,g.f)(V,X,new Response(null,{status:500}));return}finally{(()=>{if(!o)return;let e=t.statusCode;o.setAttributes({"http.status_code":e,"next.rsc":!1}),e&&e>=500&&(o.setStatus({code:n.J.ERROR}),o.setAttribute("error.type",e.toString()));let r=B.getRootSpanAttributes();if(!r)return;if(r.get("next.span_type")!==u.q.handleRequest)return console.warn(`Unexpected root span type '${r.get("next.span_type")}'. Please report this Next.js issue https://github.com/vercel/next.js`);let a=r.get("next.route")||W,i=`${_} ${a}`;o.setAttributes({"next.route":a,"http.route":a,"next.span_name":i}),o.updateName(i),P&&P!==o&&(P.setAttribute("http.route",a),P.updateName(i))})()}};K||void 0===e.url||null==C||C.setAttribute("http.target",e.url),await ee(C)}e.s(["handler",0,P,"patchFetch",0,function(){return(0,a.f)({workAsyncStorage:x,workUnitAsyncStorage:T})},"routeModule",0,b,"serverHooks",0,C,"workAsyncStorage",0,x,"workUnitAsyncStorage",0,T])},87576,e=>{"use strict";var t=e.i(89171),r=e.i(12081),a=e.i(47540),o=e.i(40621),n=e.i(47499);let i={"india-tours":"/india-tour/","nepal-tours":"/nepal-tour/"};function l(e){var t;let r,a=(e??"").trim();if(!a||"#"===a)return"/";if(a.startsWith("#"))return a;try{r=new URL(a,"http://localhost")}catch{return"/"}let o=r.searchParams.get("tour_category");if(o&&i[o])return i[o];if(/^https?:\/\//i.test(a)&&!function(e){let t=e.toLowerCase();if("localhost"===t||"127.0.0.1"===t||t.endsWith("namasteindia24.com"))return!0;try{return new URL(n.$.wpGraphqlUrl).hostname.toLowerCase()===t}catch{return!1}}(r.hostname))return a;let l=r.pathname||"/",s=function(){try{return new URL(n.$.wpGraphqlUrl).pathname.replace(/\/graphql\/?$/i,"")}catch{return""}}();return s&&(l===s||l.startsWith(`${s}/`))&&(l=l.slice(s.length)||"/"),l.startsWith("/")||(l=`/${l}`),`${!(t=l)||"/"===t?"/":t.endsWith("/")?t:`${t}/`}${r.search}${r.hash}`}let s=`
  title
  metaDescription
  focusKeyphrase
  metaKeywords
  canonicalUrl
  robotsIndex
  robotsFollow
  opengraphTitle
  opengraphDescription
  opengraphImage { sourceUrl altText }
  twitter { card title description image }
`;function c(e){return(e??"").replace(/<[^>]+>/g," ").replace(/&amp;/g,"&").replace(/\s+/g," ").trim()}function u(e,t){let a=c(e?.title)||t.title,o=c(e?.metaDescription)||t.description,n=c(e?.opengraphImage?.sourceUrl)||t.image,i=c(e?.opengraphImage?.altText)||t.imageAlt||a,l=t.path,s="summary"===c(e?.twitter?.card)?"summary":"summary_large_image",u=[c(e?.focusKeyphrase),...c(e?.metaKeywords).split(",")].map(e=>e.trim()).filter(Boolean);return{title:a,description:o,path:l,image:n,imageAlt:i,canonical:function(e,t){if(!e)return t;if(e.startsWith("/"))return e.endsWith("/")||"/"===e?e:`${e}/`;try{let t=new URL(e),a=new URL(r.f);if(t.hostname===a.hostname||"localhost"===t.hostname){let e=t.pathname||"/",r=a.pathname.replace(/\/$/,"");return r&&(e===r||e.startsWith(`${r}/`))&&(e=e.slice(r.length)||"/"),e.startsWith("/")||(e=`/${e}`),e.endsWith("/")?e:`${e}/`}}catch{}return t}(c(e?.canonicalUrl),l),noIndex:"noindex"===c(e?.robotsIndex).toLowerCase(),noFollow:"nofollow"===c(e?.robotsFollow).toLowerCase(),keywords:[...new Set(u)],ogTitle:c(e?.opengraphTitle)||a,ogDescription:c(e?.opengraphDescription)||o,twitterTitle:c(e?.twitter?.title)||c(e?.opengraphTitle)||a,twitterDescription:c(e?.twitter?.description)||c(e?.opengraphDescription)||o,twitterImage:c(e?.twitter?.image)||n,twitterCard:s}}function p(e){return(e??"").replace(/<[^>]+>/g," ").replace(/&amp;/g,"&").replace(/&#8217;|’/g,"’").replace(/\s+/g," ").trim()}function g(e){return(e??[]).map(e=>p(e)).filter(Boolean)}function h(e,t){let r=p(e?.sourceUrl);return r?{url:r,alt:p(e?.altText)}:{url:t,alt:""}}function y(e,t,r,a,o){return u(e,{title:t,description:r,image:a.url,imageAlt:a.alt,path:o})}let d=`
  title
  content
  maragiaSeo { ${s} }
  hero { eyebrow title copy image { sourceUrl altText } }
`,m=`
  query AboutPage {
    namastePage(role: "about") {
      ${d}
      aboutContent {
        story { eyebrow heading paragraphs }
        benefitEyebrow
        benefitHeading
        benefits
        mission { eyebrow heading paragraphs }
        principles { eyebrow items copy }
        why { eyebrow heading aside statsEyebrow stats { figure label } }
        cta { eyebrow heading copy buttonLabel buttonUrl }
      }
    }
  }
`;(0,a.cache)(async()=>{let e=(await (0,o.f)(m)).namastePage,t=e?.aboutContent;if(!e?.hero||!t)throw Error("The About page is missing in WordPress.");let r=h(e.hero.image,"/images/ab-ni24-1.png"),a=p(e.hero.copy);return{seo:y(e.maragiaSeo,p(e.hero.title)||"About Us",a,r,"/about-us/"),hero:{eyebrow:p(e.hero.eyebrow),title:p(e.hero.title),copy:a,image:r},story:{eyebrow:p(t.story?.eyebrow),heading:p(t.story?.heading),paragraphs:g(t.story?.paragraphs)},benefitEyebrow:p(t.benefitEyebrow),benefitHeading:p(t.benefitHeading),benefits:g(t.benefits),mission:{eyebrow:p(t.mission?.eyebrow),heading:p(t.mission?.heading),paragraphs:g(t.mission?.paragraphs)},principles:{eyebrow:p(t.principles?.eyebrow),items:g(t.principles?.items),copy:p(t.principles?.copy)},why:{eyebrow:p(t.why?.eyebrow),heading:p(t.why?.heading),aside:p(t.why?.aside),statsEyebrow:p(t.why?.statsEyebrow),stats:(t.why?.stats??[]).flatMap(e=>{let t=p(e?.figure),r=p(e?.label);return t||r?[{figure:t,label:r}]:[]})},cta:{eyebrow:p(t.cta?.eyebrow),heading:p(t.cta?.heading),copy:p(t.cta?.copy),buttonLabel:p(t.cta?.buttonLabel),buttonUrl:l(t.cta?.buttonUrl)}}});let w=`
  query FounderPage {
    namastePage(role: "about-me") {
      ${d}
      founderContent { story { eyebrow heading paragraphs } cta { label url } }
    }
  }
`;(0,a.cache)(async()=>{let e=(await (0,o.f)(w)).namastePage;if(!e?.hero||!e.founderContent)throw Error("The Meet Sunny page is missing in WordPress.");let t=h(e.hero.image,"/images/NI1.jpg"),r=p(e.hero.copy)||p(e.founderContent.story?.paragraphs?.[0]);return{seo:y(e.maragiaSeo,p(e.hero.title)||"Meet Sunny",r,t,"/about-me/"),hero:{eyebrow:p(e.hero.eyebrow),title:p(e.hero.title),copy:p(e.hero.copy),image:t},story:{eyebrow:p(e.founderContent.story?.eyebrow),heading:p(e.founderContent.story?.heading),paragraphs:g(e.founderContent.story?.paragraphs)},cta:{label:p(e.founderContent.cta?.label),url:l(e.founderContent.cta?.url)}}});let f=`
  query GalleryPage {
    namastePage(role: "gallery") {
      ${d}
      galleryContent {
        eyebrow
        heading
        copy
        images { sourceUrl altText }
      }
    }
  }
`;(0,a.cache)(async()=>{let e=(await (0,o.f)(f)).namastePage;if(!e?.hero)throw Error("The gallery page is missing in WordPress.");let t=(e.galleryContent?.images??[]).flatMap(e=>{let t=p(e?.sourceUrl);return t?[{src:t,alt:p(e?.altText)}]:[]}),r=h(e.hero.image,t[0]?.src||"/images/tm-copy.jpg");return{seo:y(e.maragiaSeo,p(e.hero.title)||"Travel Gallery",p(e.hero.copy),r,"/our-gallery/"),hero:{eyebrow:p(e.hero.eyebrow),title:p(e.hero.title),copy:p(e.hero.copy),image:r},intro:{eyebrow:p(e.galleryContent?.eyebrow),heading:p(e.galleryContent?.heading),copy:p(e.galleryContent?.copy)},images:t}});let b=`
  query ContactPage {
    namastePage(role: "contact") {
      ${d}
      contactContent { eyebrow heading copy }
    }
  }
`;(0,a.cache)(async()=>{let e=(await (0,o.f)(b)).namastePage;if(!e?.hero)throw Error("The contact page is missing in WordPress.");let t=h(e.hero.image,"/images/btm-copy.jpg");return{seo:y(e.maragiaSeo,p(e.hero.title)||"Contact Us",p(e.hero.copy),t,"/contact-us/"),hero:{eyebrow:p(e.hero.eyebrow),title:p(e.hero.title),copy:p(e.hero.copy),image:t},intro:{eyebrow:p(e.contactContent?.eyebrow),heading:p(e.contactContent?.heading),copy:p(e.contactContent?.copy)}}});let x=`
  query FaqPage {
    namastePage(role: "faq") {
      ${d}
      faqPageContent { eyebrow heading copy buttonLabel buttonUrl }
    }
    namasteFaqs { title answer }
  }
`;function T(e){var t;let r,a,o=p(e.slug),n=p(e.title);return o&&n?{slug:o,title:n,excerpt:p(e.excerpt),date:p(e.date),dateLabel:(r=(t=p(e.date)).slice(0,10),Number.isNaN((a=new Date(`${r}T00:00:00`)).getTime())?t:a.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"})),image:h(e.featuredImage?.node,"/images/NI2.jpg"),kicker:p(e.kicker)}:null}(0,a.cache)(async()=>{let e=await (0,o.f)(x),t=e.namastePage;if(!t?.hero)throw Error("The FAQ page is missing in WordPress.");let r=h(t.hero.image,"/images/tm-copy.jpg");return{seo:y(t.maragiaSeo,p(t.hero.title)||"Frequently Asked Questions",p(t.hero.copy),r,"/faq/"),hero:{eyebrow:p(t.hero.eyebrow),title:p(t.hero.title),copy:p(t.hero.copy),image:r},intro:{eyebrow:p(t.faqPageContent?.eyebrow),heading:p(t.faqPageContent?.heading),copy:p(t.faqPageContent?.copy),buttonLabel:p(t.faqPageContent?.buttonLabel),buttonUrl:l(t.faqPageContent?.buttonUrl)},items:(e.namasteFaqs??[]).flatMap(e=>{let t=p(e?.title),r=p(e?.answer);return t&&r?[{question:t,answer:r}]:[]})}});let C=`
  query JournalPage {
    namastePage(role: "journal") {
      ${d}
    }
    posts(first: 20, where: { status: PUBLISH, orderby: { field: DATE, order: DESC } }) {
      nodes {
        slug
        title
        excerpt
        date
        featuredImage { node { sourceUrl altText } }
        kicker
      }
    }
  }
`,P=(0,a.cache)(async()=>{let e=await (0,o.f)(C),t=e.namastePage;if(!t?.hero)throw Error("The journal page is missing in WordPress.");let r=h(t.hero.image,"/images/NI2.jpg");return{seo:y(t.maragiaSeo,p(t.hero.title)||"India Travel Journal",p(t.hero.copy),r,"/blogs/"),hero:{eyebrow:p(t.hero.eyebrow),title:p(t.hero.title),copy:p(t.hero.copy),image:r},entries:(e.posts?.nodes??[]).flatMap(e=>{let t=e?T(e):null;return t?[t]:[]})}}),v=`
  query JournalArticle($slug: ID!) {
    post(id: $slug, idType: SLUG) {
      slug
      title
      excerpt
      content
      date
      featuredImage { node { sourceUrl altText } }
      kicker
      articleSidebar { eyebrow title copy ctaLabel ctaUrl }
      maragiaSeo { ${s} }
    }
  }
`;async function U(e,t,r){let a=(await (0,o.f)(`query LegalPage { namastePage(role: "${e}") { ${d} } }`)).namastePage;if(!a?.hero)throw Error(`The ${e} page is missing in WordPress.`);let n=h(a.hero.image,r);return{seo:y(a.maragiaSeo,p(a.hero.title)||p(a.title),p(a.hero.copy),n,t),hero:{eyebrow:p(a.hero.eyebrow),title:p(a.hero.title)||p(a.title),copy:p(a.hero.copy),image:n},html:a.content??""}}(0,a.cache)(async e=>{let t=(await (0,o.f)(v,{slug:e})).post;if(!t)return null;let r=T(t);if(!r)return null;let a=t.articleSidebar;return{...r,contentHtml:t.content??"",sidebar:{eyebrow:p(a?.eyebrow),title:p(a?.title),copy:p(a?.copy),ctaLabel:p(a?.ctaLabel),ctaUrl:l(a?.ctaUrl)},seo:y(t.maragiaSeo,r.title,r.excerpt,r.image,`/${r.slug}/`)}}),(0,a.cache)(()=>U("terms","/terms-and-conditions/","/images/ab-ni24-1.png")),(0,a.cache)(()=>U("privacy","/privacy-policy/","/images/ab-ni24-1.png"));let S=`
  pageTitle
  days
  listPrice
  price
  rating
  region
  category
  categorySlug
  intro
  route
  groupSize
  travelStyle
  healthNote
  tags
  cardImage { sourceUrl altText }
  heroImage { sourceUrl altText }
  itinerary { summary paragraphs }
  included
  excluded
  extras
  documents
  seasons
  seasonNotes
`;function q(e){return(e??"").replace(/<[^>]+>/g," ").replace(/&amp;/g,"&").replace(/\s+/g," ").trim()}function R(e){return(e??[]).map(e=>q(e)).filter(Boolean)}function $(e){let t=q(e?.slug),r=q(e?.title),a=e?.tourFields,o=q(a?.cardImage?.sourceUrl);return t&&r&&o?{slug:t,name:r,days:Number(a?.days??0),listPrice:q(a?.listPrice),rating:q(a?.rating),tags:R(a?.tags),image:o,region:q(a?.region)}:null}(0,a.cache)(async e=>{let t=(await (0,o.f)(`
      query TourCategory($slug: String!) {
        namasteTourCategory(slug: $slug) {
          name
          heading
          slug
          description
          featuredImage { sourceUrl altText }
          maragiaSeo { ${s} }
          tours {
            slug
            title
            tourFields {
              days
              listPrice
              rating
              region
              tags
              cardImage { sourceUrl altText }
            }
          }
        }
      }
    `,{slug:e})).namasteTourCategory,r=q(t?.name),a=q(t?.slug);if(!t||!r||!a)return null;let n=q(t.featuredImage?.sourceUrl),l=q(t.featuredImage?.altText)||r,c=i[a]??"/",p=q(t.description),g=q(t.heading)||r;return{slug:a,name:r,heading:g,description:p,path:c,image:n,imageAlt:l,seo:u(t.maragiaSeo,{title:r,description:p,image:n,imageAlt:l,path:c}),tours:(t.tours??[]).flatMap(e=>{let t=$(e);return t?[t]:[]})}}),(0,a.cache)(async e=>(function(e){var t,r;let a=$(e),o=e?.tourFields;if(!a||!o)return null;let n=q(o.heroImage?.sourceUrl)||a.image,l=q(o.pageTitle)||a.name,s=q(o.intro),c=q(o.categorySlug);return{...a,title:l,price:q(o.price)||a.listPrice,hero:n,heroAlt:q(o.heroImage?.altText)||a.name,category:q(o.category),categoryPath:i[c]??"/",intro:s,description:q(e?.maragiaSeo?.metaDescription)||s,route:q(o.route),groupSize:q(o.groupSize),travelStyle:q(o.travelStyle),healthNote:q(o.healthNote),itinerary:(o.itinerary??[]).flatMap(e=>{let t=q(e?.summary),r=R(e?.paragraphs);return t||0!==r.length?[{summary:t,paragraphs:r}]:[]}),included:R(o.included),excluded:R(o.excluded),extras:R(o.extras),documents:R(o.documents),seasons:R(o.seasons),seasonNotes:R(o.seasonNotes),path:(t=a.slug,`/${t}/`),seo:u(e?.maragiaSeo,{title:l,description:q(e?.maragiaSeo?.metaDescription)||s,image:n,imageAlt:q(o.heroImage?.altText)||a.name,path:(r=a.slug,`/${r}/`)})}})((await (0,o.f)(`
      query TourBySlug($slug: ID!) {
        tour(id: $slug, idType: SLUG) {
          slug
          title
          maragiaSeo { ${s} }
          tourFields { ${S} }
        }
      }
    `,{slug:e})).tour??null));let E=(0,a.cache)(async()=>((await (0,o.f)(`
    query TourSlugs {
      namasteTours { slug }
    }
  `)).namasteTours??[]).map(e=>q(e?.slug)).filter(Boolean));async function I(){let e=new Date,[t,a]=await Promise.all([E().catch(()=>[]),P().catch(()=>null)]);return[{path:"/",priority:1,changeFrequency:"weekly"},{path:"/india-tour/",priority:.9,changeFrequency:"weekly"},{path:"/nepal-tour/",priority:.9,changeFrequency:"weekly"},{path:"/about-us/",priority:.7,changeFrequency:"monthly"},{path:"/about-me/",priority:.6,changeFrequency:"monthly"},{path:"/our-gallery/",priority:.6,changeFrequency:"monthly"},{path:"/contact-us/",priority:.8,changeFrequency:"monthly"},{path:"/blogs/",priority:.7,changeFrequency:"weekly"},{path:"/faq/",priority:.5,changeFrequency:"monthly"},{path:"/terms-and-conditions/",priority:.3,changeFrequency:"yearly"},{path:"/privacy-policy/",priority:.3,changeFrequency:"yearly"},...t.map(e=>({path:`/${e}/`,priority:.8,changeFrequency:"monthly"})),...a?.entries.map(e=>({path:`/${e.slug}/`,priority:.6,changeFrequency:"monthly",lastModified:e.date?new Date(e.date):void 0}))??[]].map(t=>({url:new URL(t.path,r.f).toString(),lastModified:t.lastModified??e,changeFrequency:t.changeFrequency,priority:t.priority}))}e.s(["default",0,I,"revalidate",0,60],63034);var A=e.i(73853);async function F(){let e=await I(),r=(0,A.resolveRouteData)(e,"sitemap");return new t.NextResponse(r,{headers:{"Content-Type":"application/xml","Cache-Control":"public, max-age=0, must-revalidate"}})}e.i(63034),e.s(["GET",0,F,"revalidate",0,60],87576)}];

//# sourceMappingURL=_0muyrbf1n2d7d._.js.map