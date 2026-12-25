<template>
  <div id="app">
    <router-view
      :key="$route.fullPath"
      @auth-change="onAuthChange"
      :user="user"
    />
    <p v-if="isDemo" class="demo-note">
      ข้อมูลในหน้านี้เป็นข้อมูลสมมติ ปิดแท็บแล้วข้อมูลที่กรอกจะหายไป
      <span v-if="$route.name === 'Login'">
        <br />เข้าได้ด้วยชื่อ <b>nurse</b> รหัสผ่าน <b>demo123</b>
      </span>
    </p>
  </div>
</template>

<script>
import { mapActions } from "vuex";

export default {
  data() {
    return {
      user: null,
      isDemo: process.env.VUE_APP_DEMO === "true"
    };
  },
  mounted() {
    this.onAuthChange();
  },
  methods: {
    ...mapActions(["getWhoLogin"]),
    onAuthChange() {
      const token = localStorage.getItem("token");
      if (token) {
        this.getUser();
      }
    },
    getUser() {
      this.getWhoLogin();
    }
  }
};
</script>

<style>
#app {
  font-family: "Kanit", sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}

#nav {
  padding: 30px;
}

#nav a {
  font-weight: bold;
  color: #2c3e50;
}

#nav a.router-link-exact-active {
  color: #42b983;
}

.demo-note {
  position: fixed;
  right: 12px;
  bottom: 12px;
  z-index: 50;
  max-width: calc(100vw - 24px);
  box-sizing: border-box;
  padding: 8px 14px;
  border-radius: 6px;
  background-color: #1e3a8a;
  color: white;
  font-size: 0.875rem;
  text-align: left;
}
</style>
