<!-- docs/.vitepress/theme/layouts/PromoLayout.vue -->
<script setup lang="ts">
import SiteHeader from '../components/SiteHeader.vue'
import LandingHero from '../components/landing/LandingHero.vue'
import CheatPanel from '../components/landing/CheatPanel.vue'
import ConsolePreview from '../components/landing/ConsolePreview.vue'
import DeviceFacts from '../components/landing/DeviceFacts.vue'
import QuickStart from '../components/landing/QuickStart.vue'
import FeatureList from '../components/landing/FeatureList.vue'
import BuyerFaq from '../components/landing/BuyerFaq.vue'
import CtaStrip from '../components/CtaStrip.vue'
import SiteFooter from '../components/SiteFooter.vue'
import ReviewToast from '../components/ReviewToast.vue'
import '../styles/landing.css'
</script>

<template>
  <div class="landing">
    <SiteHeader />
    <main>
      <LandingHero />
      <CheatPanel />
      <ConsolePreview />
      <DeviceFacts />
      <QuickStart />
      <FeatureList />
      <BuyerFaq />
      <CtaStrip />
    </main>
    <SiteFooter />
    <ReviewToast />
  </div>
</template>
