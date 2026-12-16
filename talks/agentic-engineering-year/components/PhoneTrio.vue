<!--
  Three phone screenshots side by side, as the player sees slaydoku on a phone:
  playing, solved with the share card, and the start screen afterwards.
-->
<template>
  <div class="phones">
    <figure v-click="1">
      <img
        class="phone"
        src="/slaydoku-play-phone.png"
        alt="slaydoku on a phone: the floor plan with suspect cards below"
      />
      <figcaption>Play</figcaption>
    </figure>
    <figure v-click="2">
      <img
        class="phone"
        src="/slaydoku-solved-phone.png"
        alt="slaydoku solved on a phone, with a share card showing the time"
      />
      <figcaption>Solved, and share it</figcaption>
    </figure>
    <figure v-click="3">
      <img
        class="phone"
        src="/slaydoku-solved-start-phone.png"
        alt="the slaydoku start screen after solving, with the time until the next puzzle"
      />
      <figcaption>Back tomorrow</figcaption>
    </figure>
  </div>
</template>

<style scoped>
.phones {
  display: flex;
  justify-content: center;
  gap: 64px;
}
figure {
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}
img {
  height: 840px;
  width: auto;
  box-sizing: border-box;
  border: 10px solid #020617;
  border-radius: 44px;
  box-shadow: 0 16px 48px rgb(0 0 0 / 0.45);
}
figcaption {
  font-size: 28px;
  color: var(--color-muted);
}
</style>
