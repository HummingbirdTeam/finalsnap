(() => {
  const players = [...document.querySelectorAll("video")];
  for (const video of players) {
    const tools = document.createElement("section");
    tools.className = "lesson-tools";
    tools.setAttribute("aria-label", video.getAttribute("aria-label") + " controls");
    function menu(title, choices, change) {
      const label = document.createElement("label");
      const select = document.createElement("select");
      label.append(title, select);
      for (const [text, value] of choices) select.add(new Option(text, value));
      select.addEventListener("change", () => change(select.value));
      tools.append(label);
      return select;
    }
    const speed = menu("Speed", [["1×",1],["0.75×",0.75],["0.5×",0.5],["1.25×",1.25]], value => {
      video.defaultPlaybackRate = video.playbackRate = Number(value);
    });
    video.addEventListener("ratechange", () => {
      const rate = String(video.playbackRate);
      if (![...speed.options].some(o => o.value === rate)) speed.add(new Option(rate + "×",rate));
      speed.value = rate;
    });
    const tracks = [...video.textTracks];
    if (tracks.length) {
      const captions = menu("CC", [["Off",""], ...tracks.map(t => [t.label,t.language])], lang => {
        for (const t of tracks) t.mode = t.language === lang ? "showing" : "disabled";
      });
      const sync = () => { captions.value = tracks.find(t => t.mode === "showing")?.language || ""; };
      video.textTracks.addEventListener("change", sync);
      sync();
    }
    if (video.closest("#walkthrough")) {
      const steps = [["Start",0],["Select banner",10.34],["Check edges",17.76],["Cut",20.92],["Undo",29.63],["Save PNG",39.46]];
      const step = menu("Step",steps,value => {
        const seek = () => { video.currentTime = Number(value); };
        if (video.readyState) seek();
        else {
          video.addEventListener("loadedmetadata", seek, {once:true});
          video.preload = "auto";
        }
      });
      video.addEventListener("timeupdate", () => {
        if (document.activeElement !== step) step.value = String(steps.filter(s => s[1] <= video.currentTime).pop()[1]);
      });
    }
    video.after(tools);
    video.addEventListener("play", () => {
      for (const other of players) if (other !== video && !other.paused) other.pause();
    });
  }
})();
