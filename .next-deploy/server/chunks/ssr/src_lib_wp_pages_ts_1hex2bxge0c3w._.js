module.exports=[37693,a=>{"use strict";var b=a.i(717),c=a.i(33072),d=a.i(40228),e=a.i(3270);function f(a){return(a??"").replace(/<[^>]+>/g," ").replace(/&amp;/g,"&").replace(/&#8217;|’/g,"’").replace(/\s+/g," ").trim()}function g(a){return(a??[]).map(a=>f(a)).filter(Boolean)}function h(a,b){let c=f(a?.sourceUrl);return c?{url:c,alt:f(a?.altText)}:{url:b,alt:""}}function i(a,b,c,d,f){return(0,e.W)(a,{title:b,description:c,image:d.url,imageAlt:d.alt,path:f})}let j=`
  title
  content
  maragiaSeo { ${e.X} }
  hero { eyebrow title copy image { sourceUrl altText } }
`,k=`
  query AboutPage {
    namastePage(role: "about") {
      ${j}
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
`,l=(0,b.cache)(async()=>{let a=(await (0,c.f)(k)).namastePage,b=a?.aboutContent;if(!a?.hero||!b)throw Error("The About page is missing in WordPress.");let e=h(a.hero.image,"/images/ab-ni24-1.png"),j=f(a.hero.copy);return{seo:i(a.maragiaSeo,f(a.hero.title)||"About Us",j,e,"/about-us/"),hero:{eyebrow:f(a.hero.eyebrow),title:f(a.hero.title),copy:j,image:e},story:{eyebrow:f(b.story?.eyebrow),heading:f(b.story?.heading),paragraphs:g(b.story?.paragraphs)},benefitEyebrow:f(b.benefitEyebrow),benefitHeading:f(b.benefitHeading),benefits:g(b.benefits),mission:{eyebrow:f(b.mission?.eyebrow),heading:f(b.mission?.heading),paragraphs:g(b.mission?.paragraphs)},principles:{eyebrow:f(b.principles?.eyebrow),items:g(b.principles?.items),copy:f(b.principles?.copy)},why:{eyebrow:f(b.why?.eyebrow),heading:f(b.why?.heading),aside:f(b.why?.aside),statsEyebrow:f(b.why?.statsEyebrow),stats:(b.why?.stats??[]).flatMap(a=>{let b=f(a?.figure),c=f(a?.label);return b||c?[{figure:b,label:c}]:[]})},cta:{eyebrow:f(b.cta?.eyebrow),heading:f(b.cta?.heading),copy:f(b.cta?.copy),buttonLabel:f(b.cta?.buttonLabel),buttonUrl:(0,d.u)(b.cta?.buttonUrl)}}}),m=`
  query FounderPage {
    namastePage(role: "about-me") {
      ${j}
      founderContent { story { eyebrow heading paragraphs } cta { label url } }
    }
  }
`,n=(0,b.cache)(async()=>{let a=(await (0,c.f)(m)).namastePage;if(!a?.hero||!a.founderContent)throw Error("The Meet Sunny page is missing in WordPress.");let b=h(a.hero.image,"/images/NI1.jpg"),e=f(a.hero.copy)||f(a.founderContent.story?.paragraphs?.[0]);return{seo:i(a.maragiaSeo,f(a.hero.title)||"Meet Sunny",e,b,"/about-me/"),hero:{eyebrow:f(a.hero.eyebrow),title:f(a.hero.title),copy:f(a.hero.copy),image:b},story:{eyebrow:f(a.founderContent.story?.eyebrow),heading:f(a.founderContent.story?.heading),paragraphs:g(a.founderContent.story?.paragraphs)},cta:{label:f(a.founderContent.cta?.label),url:(0,d.u)(a.founderContent.cta?.url)}}}),o=`
  query GalleryPage {
    namastePage(role: "gallery") {
      ${j}
      galleryContent {
        eyebrow
        heading
        copy
        images { sourceUrl altText }
      }
    }
  }
`,p=(0,b.cache)(async()=>{let a=(await (0,c.f)(o)).namastePage;if(!a?.hero)throw Error("The gallery page is missing in WordPress.");let b=(a.galleryContent?.images??[]).flatMap(a=>{let b=f(a?.sourceUrl);return b?[{src:b,alt:f(a?.altText)}]:[]}),d=h(a.hero.image,b[0]?.src||"/images/tm-copy.jpg");return{seo:i(a.maragiaSeo,f(a.hero.title)||"Travel Gallery",f(a.hero.copy),d,"/our-gallery/"),hero:{eyebrow:f(a.hero.eyebrow),title:f(a.hero.title),copy:f(a.hero.copy),image:d},intro:{eyebrow:f(a.galleryContent?.eyebrow),heading:f(a.galleryContent?.heading),copy:f(a.galleryContent?.copy)},images:b}}),q=`
  query ContactPage {
    namastePage(role: "contact") {
      ${j}
      contactContent { eyebrow heading copy }
    }
  }
`,r=(0,b.cache)(async()=>{let a=(await (0,c.f)(q)).namastePage;if(!a?.hero)throw Error("The contact page is missing in WordPress.");let b=h(a.hero.image,"/images/btm-copy.jpg");return{seo:i(a.maragiaSeo,f(a.hero.title)||"Contact Us",f(a.hero.copy),b,"/contact-us/"),hero:{eyebrow:f(a.hero.eyebrow),title:f(a.hero.title),copy:f(a.hero.copy),image:b},intro:{eyebrow:f(a.contactContent?.eyebrow),heading:f(a.contactContent?.heading),copy:f(a.contactContent?.copy)}}}),s=`
  query FaqPage {
    namastePage(role: "faq") {
      ${j}
      faqPageContent { eyebrow heading copy buttonLabel buttonUrl }
    }
    namasteFaqs { title answer }
  }
`,t=(0,b.cache)(async()=>{let a=await (0,c.f)(s),b=a.namastePage;if(!b?.hero)throw Error("The FAQ page is missing in WordPress.");let e=h(b.hero.image,"/images/tm-copy.jpg");return{seo:i(b.maragiaSeo,f(b.hero.title)||"Frequently Asked Questions",f(b.hero.copy),e,"/faq/"),hero:{eyebrow:f(b.hero.eyebrow),title:f(b.hero.title),copy:f(b.hero.copy),image:e},intro:{eyebrow:f(b.faqPageContent?.eyebrow),heading:f(b.faqPageContent?.heading),copy:f(b.faqPageContent?.copy),buttonLabel:f(b.faqPageContent?.buttonLabel),buttonUrl:(0,d.u)(b.faqPageContent?.buttonUrl)},items:(a.namasteFaqs??[]).flatMap(a=>{let b=f(a?.title),c=f(a?.answer);return b&&c?[{question:b,answer:c}]:[]})}});function u(a){var b;let c,d,e=f(a.slug),g=f(a.title);return e&&g?{slug:e,title:g,excerpt:f(a.excerpt),date:f(a.date),dateLabel:(c=(b=f(a.date)).slice(0,10),Number.isNaN((d=new Date(`${c}T00:00:00`)).getTime())?b:d.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"})),image:h(a.featuredImage?.node,"/images/NI2.jpg"),kicker:f(a.kicker)}:null}let v=`
  query JournalPage {
    namastePage(role: "journal") {
      ${j}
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
`,w=(0,b.cache)(async()=>{let a=await (0,c.f)(v),b=a.namastePage;if(!b?.hero)throw Error("The journal page is missing in WordPress.");let d=h(b.hero.image,"/images/NI2.jpg");return{seo:i(b.maragiaSeo,f(b.hero.title)||"India Travel Journal",f(b.hero.copy),d,"/blogs/"),hero:{eyebrow:f(b.hero.eyebrow),title:f(b.hero.title),copy:f(b.hero.copy),image:d},entries:(a.posts?.nodes??[]).flatMap(a=>{let b=a?u(a):null;return b?[b]:[]})}}),x=`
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
      maragiaSeo { ${e.X} }
    }
  }
`,y=(0,b.cache)(async a=>{let b=(await (0,c.f)(x,{slug:a})).post;if(!b)return null;let e=u(b);if(!e)return null;let g=b.articleSidebar;return{...e,contentHtml:b.content??"",sidebar:{eyebrow:f(g?.eyebrow),title:f(g?.title),copy:f(g?.copy),ctaLabel:f(g?.ctaLabel),ctaUrl:(0,d.u)(g?.ctaUrl)},seo:i(b.maragiaSeo,e.title,e.excerpt,e.image,`/${e.slug}/`)}});async function z(a,b,d){let e=(await (0,c.f)(`query LegalPage { namastePage(role: "${a}") { ${j} } }`)).namastePage;if(!e?.hero)throw Error(`The ${a} page is missing in WordPress.`);let g=h(e.hero.image,d);return{seo:i(e.maragiaSeo,f(e.hero.title)||f(e.title),f(e.hero.copy),g,b),hero:{eyebrow:f(e.hero.eyebrow),title:f(e.hero.title)||f(e.title),copy:f(e.hero.copy),image:g},html:e.content??""}}let A=(0,b.cache)(()=>z("terms","/terms-and-conditions/","/images/ab-ni24-1.png")),B=(0,b.cache)(()=>z("privacy","/privacy-policy/","/images/ab-ni24-1.png"));a.s(["M",0,l,"d",0,r,"$",0,t,"s",0,n,"K",0,p,"b",0,y,"t",0,w,"J",0,B,"v",0,A])}];

//# sourceMappingURL=src_lib_wp_pages_ts_1hex2bxge0c3w._.js.map