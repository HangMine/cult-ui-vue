/** Compose the social preview with the live Vue LightBoard and gallery wordmark. */
export async function captureCard(browser, url, count, png) {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 640 },
    reducedMotion: 'reduce',
    locale: 'en-US',
  })
  try {
    await page.goto(url + '#/lightboard')
    const board = page.locator('.cu-board-demo').first()
    await board.getByRole('textbox').fill('你好 VUE 3')
    await board.getByRole('button', { name: 'Draw', exact: true }).click()
    await page.evaluate((count) => {
      document.documentElement.classList.add('dark')
      const art = document.createElement('section')
      art.id = 'share'
      art.innerHTML =
        '<div class="word"><div class="independent">INDEPENDENT VUE 3 PORT</div>' +
        '<h1>Cult UI <span>Vue</span></h1>' +
        '<p>' +
        count +
        ' interactive examples<br>for Vue 3 and Nuxt.</p></div>' +
        '<div class="screen"></div>' +
        '<footer><div>TypeScript &nbsp; / &nbsp; Nuxt SSR &nbsp; / &nbsp; MIT</div><div>01 &nbsp; — &nbsp; LightBoard</div></footer>'
      art
        .querySelector('.independent')
        .prepend(document.querySelector('.lab-brand-icon').cloneNode(true))
      art.querySelector('.screen').append(document.querySelector('.cu-board-demo'))
      document.body.append(art)
      document.querySelector('#app').style.display = 'none'
    }, count)
    await page.addStyleTag({
      content: `
      #share {
        position:fixed;inset:0;isolation:isolate;overflow:hidden;color:#f5faf7;
        background:radial-gradient(ellipse at 76% 46%,#175c47,transparent 37%),#0b1110;
        --mint:#4aefbd;
      }
      #share:before {
        position:absolute;inset:0;z-index:-1;content:"";
        background:radial-gradient(circle,#72efbf43 1px,transparent 1.45px) center / 16px 16px;
        mask-image:linear-gradient(90deg,transparent 20%,#000 83%);
      }
      #share .word { position:absolute;left:70px;top:92px; }
      #share .independent,#share footer {
        font:500 16px var(--font-mono);letter-spacing:.056em;display:flex;align-items:center;
        color:#c3d5cf;
      }
      #share .independent svg {width:58px;height:38px;margin-right:20px}
      #share h1 {font:600 104px/1.02 'Geist Variable';margin:69px 0 24px;letter-spacing:-.062em}
      #share h1 span {color:#50f4bd}
      #share p {font:430 38px/1.22 'Geist Variable';letter-spacing:-.033em;color:#bdcec8;margin:0}
      #share .screen {position:absolute;right:102px;top:224px;width:490px;transform:scale(1.18)}
      #share .cu-board-demo {width:100%;box-shadow:0 24px 38px #03060591,0 0 93px #48ffc027,inset 0 1px 1px #fff4;outline:1px solid #94fede38}
      #share footer {position:absolute;left:70px;right:70px;bottom:55px;justify-content:space-between;padding-top:26px;border-top:1px solid #cee4dd36;color:#9fbab1;}
      #share footer div:last-child {color:#67f8c5}
    `,
    })
    await page.evaluate(async () => {
      await document.fonts.ready
      document.activeElement?.blur()
    })
    const canvas = board.locator('canvas')
    await canvas.waitFor()
    await page.waitForFunction(
      () => document.querySelector('#share canvas')?.getAttribute('aria-label') === '你好 VUE 3',
    )
    const b = await canvas.boundingBox()
    const pt = (x, y) => [b.x + b.width * x, b.y + b.height * y]
    await page.mouse.move(...pt(0.765, 0.47))
    await page.mouse.down()
    await page.mouse.move(...pt(0.803, 0.78), { steps: 13 })
    await page.mouse.move(...pt(0.868, 0.13), { steps: 21 })
    await page.mouse.up()
    await page.mouse.move(1, 1)
    await page.locator('#share .screen').evaluate((el) => {
      el.style.rotate = '-7deg'
    })
    await page.screenshot({ path: png })
  } finally {
    await page.close()
  }
}
