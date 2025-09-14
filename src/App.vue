<script setup lang="ts">
// Component logic can be added here as needed
</script>

<template>
  <div class="min-h-screen bg-background-dark text-text-white font-sf-pro">
    <!-- Header -->
    <header class="bg-background-dark-alt py-10 px-8 flex justify-center items-center">
      <div class="flex items-center gap-5 w-full max-w-6xl">
        <div class="flex items-center gap-10 flex-1">
          <!-- Logo -->
          <div class="flex items-center">
            <img src="https://api.builder.io/api/v1/image/assets/TEMP/614ca291cda62ca5b926587fed4d56d408262d8b?width=334"
                 alt="Botlium Logo"
                 class="w-42 h-13" />
          </div>

          <!-- Navigation -->
          <nav class="flex items-center gap-5 flex-1">
            <a href="#" class="text-gray-300 text-sm font-normal leading-[130%] tracking-tight hover:text-white transition-colors">About Us</a>
            <a href="#" class="text-gray-300 text-sm font-normal leading-[130%] tracking-tight hover:text-white transition-colors">Invest</a>
            <a href="#" class="text-gray-300 text-sm font-normal leading-[130%] tracking-tight hover:text-white transition-colors">Pricing</a>
          </nav>
        </div>

        <!-- Auth Buttons -->
        <div class="flex items-center gap-3">
          <button class="btn-ghost">Log In</button>
          <button class="btn-primary gap-1.5">
            <svg width="24" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20.5 12V18C20.5 20.21 18.71 22 16.5 22H8.5C6.29 22 4.5 20.21 4.5 18V12C4.5 11.45 4.95 11 5.5 11H7.47C8.02 11 8.47 11.45 8.47 12V15.14C8.47 15.88 8.88 16.56 9.53 16.91C9.82 17.07 10.14 17.15 10.47 17.15C10.85 17.15 11.23 17.04 11.56 16.82L12.51 16.2L13.39 16.79C14 17.2 14.78 17.25 15.43 16.9C16.09 16.55 16.5 15.88 16.5 15.13V12C16.5 11.45 16.95 11 17.5 11H19.5C20.05 11 20.5 11.45 20.5 12Z" fill="currentColor"/>
              <path d="M22 7V8C22 9.1 21.47 10 20 10H5C3.47 10 3 9.1 3 8V7C3 5.9 3.47 5 5 5H20C21.47 5 22 5.9 22 7Z" fill="currentColor"/>
              <path d="M12.1398 4.99994H6.61978C6.27978 4.62994 6.28978 4.05994 6.64978 3.69994L8.06978 2.27994C8.43978 1.90994 9.04978 1.90994 9.41978 2.27994L12.1398 4.99994Z" fill="#F5F5F5"/>
              <path d="M18.3696 4.99994H12.8496L15.5696 2.27994C15.9396 1.90994 16.5496 1.90994 16.9196 2.27994L18.3396 3.69994C18.6996 4.05994 18.7096 4.62994 18.3696 4.99994Z" fill="#F5F5F5"/>
              <path d="M14.4704 11C15.0204 11 15.4704 11.45 15.4704 12V15.13C15.4704 15.93 14.5804 16.41 13.9204 15.96L13.0204 15.36C12.6904 15.14 12.2604 15.14 11.9204 15.36L10.9804 15.98C10.3204 16.42 9.44043 15.94 9.44043 15.15V12C9.44043 11.45 9.89043 11 10.4404 11H14.4704Z" fill="#F5F5F5"/>
            </svg>
            Register
          </button>
        </div>
      </div>
    </header>

    <!-- Hero Section -->
    <section class="bg-background-dark-alt py-20 px-8 flex items-center">
      <div class="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div class="space-y-10">
          <div class="space-y-4">
            <h1 class="text-3xl lg:text-[40px] font-semibold leading-[130%] tracking-tight text-white">
              Trade cryptocurrencies<br>
              on Binance with AI Bots
            </h1>
            <p class="text-sm leading-[130%] tracking-tight text-white">
              Create account, connect your Binance,<br>
              get 10$ welcome deposit and start trading with AI bots!
            </p>
          </div>

          <div class="space-y-3">
            <button class="btn-primary w-full max-w-80 h-12 gap-2">
              <svg width="24" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12.5 12C15.2614 12 17.5 9.76142 17.5 7C17.5 4.23858 15.2614 2 12.5 2C9.73858 2 7.5 4.23858 7.5 7C7.5 9.76142 9.73858 12 12.5 12Z" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M3.91016 22C3.91016 18.13 7.76015 15 12.5002 15C13.4602 15 14.3902 15.13 15.2602 15.37" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M22.5 18C22.5 18.75 22.29 19.46 21.92 20.06C21.71 20.42 21.44 20.74 21.13 21C20.43 21.63 19.51 22 18.5 22C17.04 22 15.77 21.22 15.08 20.06C14.71 19.46 14.5 18.75 14.5 18C14.5 16.74 15.08 15.61 16 14.88C16.69 14.33 17.56 14 18.5 14C20.71 14 22.5 15.79 22.5 18Z" stroke="white" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M16.9404 18L17.9304 18.99L20.0604 17.02" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              Sign up with Email
            </button>

            <div class="flex items-center gap-2.5 text-xs text-white max-w-80">
              <div class="h-px bg-gray-300 flex-1"></div>
              <span>or continue with</span>
              <div class="h-px bg-gray-300 flex-1"></div>
            </div>

            <button class="btn-secondary w-full max-w-80 h-9 gap-1.5">
              <img src="https://api.builder.io/api/v1/image/assets/TEMP/9eb0718d321f0e3020f7702b5987f640fd03e5ac?width=34"
                   alt="Binance"
                   class="w-4 h-4" />
              Binance
            </button>
          </div>
        </div>

        <div class="flex justify-center">
          <img src="https://api.builder.io/api/v1/image/assets/TEMP/47a476306c4290aa8a072f38e20d2d33b04690a8?width=1110"
               alt="Crypto visualization"
               class="max-w-full h-auto" />
        </div>
      </div>
    </section>

    <!-- Promotional Banners Section -->
    <section class="bg-background-dark-alt py-20 px-8">
      <div class="w-full max-w-6xl mx-auto space-y-8">
        <!-- Trading Bots Banner -->
        <div class="relative rounded-xl overflow-hidden">
          <img src="https://api.builder.io/api/v1/image/assets/TEMP/0cfb1f705f4053f90fa05c12928039f72d8fa104?width=2250"
               alt="Trading bots background"
               class="w-full h-72 object-cover" />
          <div class="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent">
            <div class="h-full flex flex-col justify-center px-12 space-y-4">
              <h2 class="text-2xl lg:text-[32px] font-medium leading-[130%] tracking-tight text-white max-w-md">
                Trade with 300+ trading bots and bot combinations
              </h2>
              <p class="text-lg lg:text-xl leading-[130%] tracking-tight text-white max-w-md">
                With Botlium you can find most profitable bots or bot combinations and use it for crypto trading
              </p>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <!-- Business Model Banner -->
          <div class="relative bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-xl p-12 h-[664px] overflow-hidden">
            <img src="https://api.builder.io/api/v1/image/assets/TEMP/7f46c24b04ac50d8e4e589779fe877dbc94c5f11?width=1100"
                 alt="Business model background"
                 class="absolute inset-0 w-full h-full object-cover mix-blend-overlay" />
            <div class="relative z-10 h-full flex flex-col justify-between">
              <div class="space-y-4">
                <h3 class="text-2xl lg:text-[32px] font-medium leading-[130%] tracking-tight text-white">
                  We earn only when you earn
                </h3>
                <h4 class="text-xl lg:text-2xl font-medium leading-[130%] tracking-tight text-white">
                  Everything is very simple
                </h4>
                <div class="space-y-2">
                  <p class="text-lg lg:text-xl leading-[130%] tracking-tight text-white">
                    We earn only when you earn profit with our bots or bot combinations
                  </p>
                  <p class="text-lg lg:text-xl leading-[130%] tracking-tight text-white">
                    You will pay us only <span class="text-2xl lg:text-[32px] font-medium">20%</span> of earned profit*
                  </p>
                </div>
              </div>

              <div class="space-y-4">
                <button class="btn-primary w-full max-w-80 h-12 gap-2">
                  <svg width="24" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12.6201 14.62L15.1801 12.06L12.6201 9.5" stroke="white" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M4.94043 12.0601H15.1104" stroke="white" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M12.9404 4C17.3604 4 20.9404 7 20.9404 12C20.9404 17 17.3604 20 12.9404 20" stroke="white" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                  Learn more about our business model
                </button>
                <p class="text-xs leading-[130%] tracking-tight text-white">
                  * - No subscription, no prepaid plans, no bill, no surprise charges and no hidden fee. You earn profit, we get 10% commission.
                </p>
              </div>
            </div>
          </div>

          <!-- Welcome Deposit Banner -->
          <div class="relative bg-gradient-to-br from-warning-500 to-orange-400 rounded-xl p-12 h-[664px] overflow-hidden">
            <div class="relative z-10 h-full flex flex-col justify-between">
              <div class="space-y-4">
                <h3 class="text-2xl lg:text-[32px] font-medium leading-[130%] tracking-tight text-text-dark">
                  10$ welcome deposit for getting the taste of Botlium
                </h3>
                <div class="space-y-4">
                  <p class="text-lg lg:text-xl font-medium leading-[130%] tracking-tight text-text-dark">
                    While you sign up, we will add 10$ to your deposit account at Botlium.
                    When you will earn 100$ from trading with our bots we will get 10$ as a fee.
                  </p>
                </div>
              </div>

              <div class="space-y-4">
                <p class="text-xl lg:text-2xl font-medium leading-[130%] tracking-tight text-text-dark text-center">
                  Get your first 100$ profit with Botlium for free. Try it and earn!
                </p>
                <button class="btn-primary w-full h-12 gap-2">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M11.6797 14.62L14.2397 12.06L11.6797 9.5" stroke="white" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M4 12.0601H14.17" stroke="white" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M12 4C16.42 4 20 7 20 12C20 17 16.42 20 12 20" stroke="white" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                  Get 10$ welcome deposit and start trading
                </button>
              </div>
            </div>

            <!-- Decorative chart -->
            <svg class="absolute bottom-0 left-0 w-full h-64" viewBox="0 0 550 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 120L10.3318 125L19.6833 130H29.0347L38.3861 115L47.7376 118L57.089 145L66.4404 114L75.7918 110L85.1433 162L96.0784 137L103.846 162L113.198 151L122.549 130L131.9 117L141.252 155L150.603 123L159.955 128L169.306 162L178.658 103L188.009 113L197.36 132L206.712 127L216.063 155L225.415 151L234.766 128L244.118 127L253.469 143L262.82 122L272.172 118L281.523 160L290.875 140L300.226 135L309.578 147L317.5 103L328.281 165L342.157 96L375 103L404.5 81.5L442.5 86.5" stroke="#FFB13D" stroke-width="7" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>
      </div>
    </section>

    <!-- Bot Cards Section -->
    <section class="bg-background-dark py-20 px-8">
      <div class="w-full max-w-6xl mx-auto space-y-8">
        <!-- Section Header -->
        <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          <h2 class="text-2xl lg:text-[32px] font-medium leading-[130%] tracking-tight text-white">
            Most effective bots
          </h2>

        </div>

        <!-- Bot Cards Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <!-- Bot Card Template (repeated 9 times) -->
          <div v-for="n in 9" :key="n" class="bg-background-card rounded-xl p-8 space-y-4">
            <!-- Bot Header -->
            <div class="flex justify-between items-center">
              <div class="flex items-center gap-2">
                <svg width="24" height="24" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g clip-path="url(#clip0_4301_2549)">
                    <path d="M0 1.86967V23.1303C0 23.8868 0.613185 24.5 1.36967 24.5H22.6303C23.3868 24.5 24 23.8868 24 23.1303V1.86967C23.9999 1.11318 23.3868 0.5 22.6303 0.5H1.36967C0.613185 0.5 0 1.11318 0 1.86967ZM10.9419 7.04374H7.17549C6.79721 7.04374 6.48956 7.35139 6.48956 7.72966V11.3528H3.34697V7.72966C3.34697 5.61868 5.0645 3.90115 7.17549 3.90115H10.942L10.9419 7.04374ZM20.653 17.2703C20.653 19.3813 18.9355 21.0989 16.8245 21.0989H13.058V17.9563H16.8245C17.2028 17.9563 17.5104 17.6486 17.5104 17.2703V13.6472H20.653V17.2703Z" fill="#FF037C"/>
                  </g>
                  <defs>
                    <clipPath id="clip0_4301_2549">
                      <rect width="24" height="24" fill="white" transform="translate(0 0.5)"/>
                    </clipPath>
                  </defs>
                </svg>
                <span class="text-white text-base font-medium">TradeSanta</span>
              </div>
              <span class="text-success text-lg lg:text-xl font-medium">+52%</span>
            </div>

            <!-- Chart -->
            <div class="h-24 bg-gradient-to-t from-success/20 to-transparent rounded flex items-end">
              <svg class="w-full h-16" viewBox="0 0 373 97" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M1 19L10.5385 25L20.0769 29.8H29.6154L39.1538 15.4L48.6923 17.8L58.2308 45.4L67.7692 13L77.3077 9.4L86.8462 63.4L96.3846 5.8L105.923 63.4L115.462 51.4L125 29.8L134.538 16.6L144.077 56.2L153.615 22.6L163.154 27.4L172.692 63.4L182.231 1L191.769 11.8L201.308 32.2L210.846 26.2L220.385 56.2L229.923 51.4L239.462 27.4L249 26.2L258.538 43L268.077 21.4L277.615 17.8L287.154 61L296.692 40.6L306.231 34.6L315.769 47.8L325.308 5.8L334.846 65.8L344.385 14.2L353.923 19L363.462 56.2H373V97H1V19Z" fill="url(#paint0_linear_4301_2556)"/>
                <path d="M1 19L10.5385 25L20.0769 29.8H29.6154L39.1538 15.4L48.6923 17.8L58.2308 45.4L67.7692 13L77.3077 9.4L86.8462 63.4L96.3846 5.8L105.923 63.4L115.462 51.4L125 29.8L134.538 16.6L144.077 56.2L153.615 22.6L163.154 27.4L172.692 63.4L182.231 1L191.769 11.8L201.308 32.2L210.846 26.2L220.385 56.2L229.923 51.4L239.462 27.4L249 26.2L258.538 43L268.077 21.4L277.615 17.8L287.154 61L296.692 40.6L306.231 34.6L315.769 47.8L325.308 5.8L334.846 65.8L344.385 14.2L353.923 19L363.462 56.2H373" stroke="#30E0A1" stroke-linejoin="round"/>
                <defs>
                  <linearGradient id="paint0_linear_4301_2556" x1="-185" y1="97" x2="-185" y2="1" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#181A20" stop-opacity="0"/>
                    <stop offset="1" stop-color="#3F977A"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <!-- Bot Info -->
            <div class="flex justify-between items-center">
              <span class="text-white text-xs">Running time</span>
              <span class="text-white text-xs">140d 11h 54m</span>
            </div>

            <!-- Actions -->
            <div class="flex justify-between items-center">
              <button class="flex items-center gap-1 text-white text-xs">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4.58691 12.1002V10.7202" stroke="white" stroke-linecap="round"/>
                  <path d="M8 12.0998V9.33984" stroke="white" stroke-linecap="round"/>
                  <path d="M11.4131 12.0998V7.95312" stroke="white" stroke-linecap="round"/>
                  <path d="M11.4136 3.8999L11.1069 4.2599C9.40691 6.24657 7.12691 7.65324 4.58691 8.28657" stroke="white" stroke-linecap="round"/>
                  <path d="M9.45996 3.8999H11.4133V5.84657" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M5.99967 14.6668H9.99967C13.333 14.6668 14.6663 13.3335 14.6663 10.0002V6.00016C14.6663 2.66683 13.333 1.3335 9.99967 1.3335H5.99967C2.66634 1.3335 1.33301 2.66683 1.33301 6.00016V10.0002C1.33301 13.3335 2.66634 14.6668 5.99967 14.6668Z" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                Full statistics
              </button>
            </div>

            <button class="btn-primary w-full h-10">Use this bot</button>
          </div>
        </div>

        <!-- Pagination -->
        <div class="flex items-center justify-center gap-5">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.0002 13.28L5.65355 8.9333C5.14022 8.41997 5.14022 7.57997 5.65355 7.06664L10.0002 2.71997" stroke="white" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <div class="flex items-center gap-5">
            <button class="w-7 h-7 rounded bg-primary/10 text-white text-xs font-medium flex items-center justify-center">1</button>
            <button class="w-7 h-7 rounded text-white text-xs font-medium flex items-center justify-center hover:bg-primary/10">2</button>
            <button class="w-7 h-7 rounded text-white text-xs font-medium flex items-center justify-center hover:bg-primary/10">3</button>
            <button class="w-7 h-7 rounded text-white text-xs font-medium flex items-center justify-center hover:bg-primary/10">4</button>
            <button class="w-7 h-7 rounded text-white text-xs font-medium flex items-center justify-center hover:bg-primary/10">5</button>
          </div>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5.94043 13.28L10.2871 8.9333C10.8004 8.41997 10.8004 7.57997 10.2871 7.06664L5.94043 2.71997" stroke="white" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-background-dark-alt py-12 px-8">
      <div class="w-full max-w-6xl mx-auto space-y-6">
        <!-- Social Links -->
        <div class="flex items-center justify-center gap-8">
          <span class="text-gray-750 text-xs font-bold">Community</span>
          <div class="flex items-center gap-8">
            <a href="#" class="text-gray-750 hover:text-white transition-colors">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8.81836 12.481C8.81836 13.1692 9.32308 13.7308 9.94193 13.7308C10.5667 13.7308 11.0654 13.169 11.0654 12.481C11.078 11.7928 10.5663 11.2312 9.94193 11.2312C9.31079 11.2312 8.81836 11.793 8.81836 12.481Z" fill="currentColor"/>
                <path d="M12.9658 12.481C12.9658 13.1692 13.4718 13.7308 14.0899 13.7308C14.721 13.7308 15.2135 13.169 15.2135 12.481C15.2261 11.7928 14.7143 11.2312 14.0899 11.2312C13.4589 11.2312 12.9658 11.793 12.9658 12.481Z" fill="currentColor"/>
                <path fill-rule="evenodd" clip-rule="evenodd" d="M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12ZM13.7742 7.27979C14.6769 7.43114 15.5417 7.70285 16.3559 8.07514H16.3582C17.7718 10.1392 18.4738 12.4746 18.2021 15.1636C17.122 15.9526 16.0679 16.4322 15.039 16.7479C14.7862 16.4071 14.5592 16.0408 14.3636 15.6559C14.736 15.5169 15.0901 15.3465 15.4302 15.1446C15.3634 15.0969 15.2993 15.0455 15.2338 14.9929C15.2131 14.9763 15.1923 14.9595 15.1711 14.9428C13.1385 15.8833 10.9098 15.8833 8.852 14.9428C8.76888 15.0119 8.68087 15.0818 8.59287 15.1446C8.93365 15.3465 9.28729 15.5169 9.65958 15.6559C9.464 16.0409 9.237 16.4071 8.98415 16.7479C7.95467 16.4323 6.90681 15.9526 5.82103 15.1636C5.60017 12.8407 6.04203 10.4864 7.67688 8.07514C8.48544 7.70236 9.35015 7.43135 10.2591 7.27979C10.3652 7.47536 10.4987 7.74078 10.5867 7.94893C11.5334 7.80993 12.4867 7.80993 13.4466 7.94893C13.5347 7.74078 13.6604 7.47536 13.7742 7.27979Z" fill="currentColor"/>
              </svg>
            </a>
            <!-- Add more social icons as needed -->
          </div>
        </div>

        <!-- Divider -->
        <div class="h-px bg-gray-750 w-full"></div>

        <!-- Copyright -->
        <div class="text-center">
          <p class="text-gray-750 text-xs">© 2022 Botlium. All rights reserved</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
/* Additional component-specific styles if needed */
</style>
