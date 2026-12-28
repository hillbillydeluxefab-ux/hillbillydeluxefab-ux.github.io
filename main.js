/**
 * SITE — outbound links. Edit a URL here.
 * Every element with data-site="key" is updated from this object.
 */
const SITE = {
  youtubeSubscribe: "https://www.youtube.com/@hillbillydeluxefabrication?sub_confirmation=1",
  youtube: "https://www.youtube.com/@hillbillydeluxefabrication",
  etsy: "https://hillbillydeluxefab.etsy.com",
  facebook: "https://www.facebook.com/579085715282411",
  tiktok: "https://www.tiktok.com/@hillbillydeluxefab",
};

(function () {
  document.querySelectorAll("[data-site]").forEach(function (el) {
    var url = SITE[el.getAttribute("data-site")];
    if (typeof url === "string" && url) el.href = url;
  });

  document.querySelectorAll('a[href^="http"]').forEach(function (el) {
    el.target = "_blank";
    var rel = (el.getAttribute("rel") || "").split(/\s+/).filter(Boolean);
    ["noopener", "noreferrer"].forEach(function (token) {
      if (rel.indexOf(token) === -1) rel.push(token);
    });
    el.rel = rel.join(" ");
  });

  var current = null;

  document.querySelectorAll(".video__hit").forEach(function (link) {
    link.addEventListener("click", function (event) {
      var id = link.getAttribute("data-video-id") || "";
      if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return;

      event.preventDefault();
      var media = link.closest(".video__media");
      if (!media || media.querySelector("iframe")) return;

      if (current && current.media !== media) {
        current.media.replaceChildren(current.link);
      }

      var iframe = document.createElement("iframe");
      iframe.className = "video__frame";
      iframe.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
      iframe.title = link.getAttribute("data-title") || "YouTube video";
      iframe.setAttribute(
        "allow",
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      );
      iframe.setAttribute("allowfullscreen", "");
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      current = { media: media, link: link };
      media.replaceChildren(iframe);
    });
  });
})();
