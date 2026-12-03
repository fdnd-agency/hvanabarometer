
<section class="intro-carousel">
  <h1>{title}</h1>

  <ol class={[isEnhanced && "is-enhanced"]} bind:this={slideList}>
    {#each slides as slide, index}
      <li id={slideId(index)} inert={isEnhanced && index !== currentIndex}>
        <h2>{slide.title}</h2>
        <p>{slide.text}</p>

        <nav>
          {#if index > 0}
            <a href="#{slideId(index - 1)}" rel="prev">Vorige</a>
          {/if}

          <ol>
            {#each slides as _, dotIndex}
              <li>
                <a
                  href="#{slideId(dotIndex)}"
                  aria-current={dotIndex === index ? "step" : undefined}
                >{dotIndex + 1}</a>
              </li>
            {/each}
          </ol>

          {#if index < slides.length - 1}
            <a href="#{slideId(index + 1)}" rel="next">Volgende</a>
          {:else}
            <a href={finishLink.href} rel="next">{finishLink.text}</a>
          {/if}
        </nav>
      </li>
    {/each}
  </ol>
</section>
