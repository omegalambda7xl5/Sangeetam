var e={d:2,gap:29},r=0,t=0,f=0;function s(n){let i=n-r;return i<e.gap?!1:(r=n,i>400?t=f=0:(f+=i,++t===60&&(f/t>e.gap+21&&(e.d>1?e.d=e.d>1.5?1.4:1:e.gap=60),t=f=0)),!0)}export{e as a,s as b};
