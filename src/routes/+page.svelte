<script lang="ts">
  import BookingButton from "#lib/components/BookingButton.svelte"
  import Header from "#lib/components/Header.svelte"
  import Head from "#lib/components/Head.svelte"
  import Image from "#lib/components/Image.svelte"
  import Faq from "#lib/components/Faq.svelte"
  import ConstructionBanner from "#lib/components/ConstructionBanner.svelte"
  import TestimonialRotator from "#lib/components/TestimonialRotator.svelte"

  const officeMapUrl =
    "https://www.openstreetmap.org/?mlat=47.325949&mlon=5.046676#map=17/47.325949/5.046676"

  function openOfficeMap(event: MouseEvent) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const isAndroid = /Android/i.test(navigator.userAgent)
    const isAppleMobile =
      /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
    if (!isAndroid && !isAppleMobile) return

    event.preventDefault()
    const address = encodeURIComponent("3 boulevard Thiers, 21000 Dijon")
    const appUrl = isAndroid
      ? `geo:47.325949,5.046676?q=${address}`
      : `maps://?ll=47.325949,5.046676&q=${address}`
    window.location.href = appUrl
  }

  const techniquePhotos = [
    {
      name: "technique-0155",
      alt: "Lauren montre une courbe de poids sur son ordinateur à une maman",
    },
    {
      name: "technique-0312",
      alt: "Lauren explique la mise au sein à l’aide d’un sein en tricot",
    },
    {
      name: "technique-0340",
      alt: "Lauren accompagne une maman dans l’utilisation du tire-lait",
    },
    {
      name: "technique-0254",
      alt: "Lauren montre une prise du sein avec un sein en tricot",
    },
  ]

  const supportPrinciples = [
    {
      title: "Écouter d’abord",
      description:
        "Votre histoire, votre bébé et vos envies comptent plus que n’importe quelle règle.",
    },
    {
      title: "Observer ensemble",
      description:
        "Position, mise au sein, tétées : nous regardons concrètement ce qui se passe, au calme.",
    },
    {
      title: "Respecter vos choix",
      description:
        "Mon rôle est de vous donner des repères clairs pour que vous décidiez en confiance, pas de vous imposer une méthode.",
    },
    {
      title: "Vous soutenir dans la durée",
      description:
        "Je reste disponible après la consultation pour ajuster, rassurer et suivre l’évolution.",
    },
  ]
</script>

<Head />

<div class="site-shell">
  <ConstructionBanner />
  <Header />

  <main>
    <section class="hero" id="accompagnements" aria-labelledby="hero-title">
      <Image
        class="hero-watermark"
        name="watermark"
        widths={[900]}
        width={900}
        height={800}
        sizes="40vw"
        alt=""
      />
      <div class="hero-copy">
        <h1 id="hero-title">L’allaitement, une étape dans nos vies</h1>
        <p class="intro">
          Vous attendez un bébé, ou il est déjà là. Et vous vous posez mille
          questions sur l’allaitement. Peut-être avez-vous entendu tout et son
          contraire, ou eu le sentiment de ne pas être vraiment écoutée.
          Peut-être est-ce douloureux, vous demandez-vous si bébé prend assez de
          poids ? Ici, vous pouvez poser votre fatigue, vos doutes et vos
          questions, sans jugement.
        </p>
        <div class="hero-visual hero-visual-mobile">
          <Image
            name="tenderness"
            widths={[640, 1000]}
            width={640}
            height={960}
            sizes="calc(100vw - 40px)"
            alt="Un bébé blotti sur l’épaule de sa maman pendant une consultation"
          />
        </div>
        <p class="intro">
          Je m’appelle Lauren, je suis infirmière puéricultrice diplômée d’État
          et je me forme actuellement à la certification IBCLC. Je travaille en
          néonatologie auprès des tout-petits et des mamans, et j’accompagne des
          familles dans ces premiers jours où tout bascule. J’ai aussi allaité
          mes deux enfants, sans jamais trouver un accompagnement serein. Je
          sais que l’allaitement est beau, mais qu’il peut aussi être exigeant,
          et que personne ne devrait le traverser seule.
        </p>
      </div>
      <div class="hero-visual hero-visual-desktop">
        <Image
          name="tenderness"
          widths={[640, 1000]}
          width={640}
          height={960}
          sizes="(min-width: 1280px) 520px, 42vw"
          eager={true}
          alt="Un bébé blotti sur l’épaule de sa maman pendant une consultation"
        />
      </div>
      <div class="hero-services">
        <h2 class="sr-only">Mes accompagnements</h2>
        <div class="service-grid">
          <article class="service-card">
            <h3>Vous attendez un bébé et souhaitez allaiter ?</h3>
            <p>
              Premier allaitement, expérience précédente difficile, projet de
              tire-allaitement, antécédent de chirurgie mammaire (augmentation
              ou réduction) : je vous donne des repères clairs pour aborder
              votre projet avec confiance.
            </p>
          </article>
          <article class="service-card">
            <h3>Vous avez accouché et rencontrez des difficultés ?</h3>
            <p>
              Douleurs, crevasses, prise de poids insuffisante, pleurs de votre
              bébé… Vous n’avez pas à traverser ces premiers jours seule. Je
              suis là pour vous écouter, observer avec vous et trouver des
              solutions adaptées.
            </p>
          </article>
          <article class="service-card">
            <h3>Vous reprenez bientôt le travail ?</h3>
            <p>
              Utilisation du tire-lait, organisation des tétées, diversification
              alimentaire : prenez rendez-vous pour en parler ensemble et
              préparer cette transition sereinement.
            </p>
          </article>
        </div>
      </div>
    </section>

    <section class="section approach" aria-labelledby="approach-title">
      <div class="section-heading">
        <h2 id="approach-title">Ma façon de vous accompagner</h2>
      </div>
      <div class="approach-grid">
        {#each supportPrinciples as principle, index (principle.title)}
          <article>
            <h3>
              <span class="approach-number">{index + 1}.</span>
              {principle.title}
            </h3>
            <p>{principle.description}</p>
          </article>
        {/each}
      </div>
      <div class="technique-photos">
        {#each techniquePhotos as photo (photo.name)}
          <Image
            name={photo.name}
            widths={[600]}
            width={600}
            height={900}
            sizes="(min-width: 1000px) 25vw, 50vw"
            alt={photo.alt}
          />
        {/each}
      </div>
    </section>

    <section class="section format" aria-labelledby="format-title">
      <h2 id="format-title">Où se retrouver</h2>
      <Image
        class="office-photo"
        name="office"
        widths={[800, 1400]}
        width={1400}
        height={933}
        sizes="(min-width: 1280px) 1120px, 90vw"
        alt="Lauren en consultation avec une maman dans son cabinet à Dijon"
      />
      <div class="format-items">
        <article>
          <a
            class="location-link"
            href={officeMapUrl}
            target="_blank"
            rel="noopener noreferrer"
            onclick={openOfficeMap}
          >
            <h3>À mon cabinet</h3>
            <p>3 boulevard Thiers, 21000 Dijon</p>
            <Image
              class="format-image"
              name="map-office"
              widths={[900]}
              width={900}
              height={675}
              sizes="(min-width: 1000px) 320px, (min-width: 800px) 45vw, 90vw"
              alt="Carte du cabinet, boulevard Thiers à Dijon"
            />
          </a>
        </article>
        <article>
          <h3>À votre domicile</h3>
          <p>À Dijon et dans un rayon de 20 km.</p>
          <Image
            class="format-image"
            name="map-area"
            widths={[900]}
            width={900}
            height={675}
            sizes="(min-width: 1000px) 320px, (min-width: 800px) 45vw, 90vw"
            alt="Carte de la zone d’intervention, 20 km autour de Dijon"
          />
        </article>
        <article>
          <h3>À distance</h3>
          <p>Via Whatsapp ou par téléphone</p>
          <svg
            class="format-image call-illustration"
            viewBox="0 0 400 300"
            role="img"
            aria-label="Appel avec Lauren sur un téléphone"
          >
            <clipPath id="call-portrait">
              <circle cx="200" cy="121" r="40" />
            </clipPath>
            <circle
              cx="200"
              cy="150"
              r="132"
              fill="var(--pricing-paper)"
              opacity="0.7"
            />
            <rect
              x="137"
              y="26"
              width="126"
              height="248"
              rx="22"
              fill="currentColor"
            />
            <rect
              x="145"
              y="34"
              width="110"
              height="232"
              rx="15"
              fill="var(--cream)"
            />
            <rect
              x="183"
              y="41"
              width="34"
              height="7"
              rx="3.5"
              fill="currentColor"
            />
            <image
              class="call-portrait"
              href="/images/logo-192.avif"
              x="160"
              y="81"
              width="80"
              height="80"
              clip-path="url(#call-portrait)"
            />
            <circle
              cx="200"
              cy="121"
              r="44"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
            />
            <rect
              x="168"
              y="178"
              width="64"
              height="6"
              rx="3"
              fill="currentColor"
            />
            <rect
              x="179"
              y="192"
              width="42"
              height="5"
              rx="2.5"
              fill="currentColor"
              opacity="0.5"
            />
            <circle cx="200" cy="232" r="19" fill="var(--terracotta)" />
            <path
              d="M193 223l4-1 3 6-3 3c1 3 3 5 6 6l3-3 6 3-1 4c-8 3-21-9-18-18Z"
              fill="var(--cream)"
            />
          </svg>
        </article>
      </div>
    </section>

    <section
      class="section pricing"
      id="tarifs"
      aria-labelledby="pricing-title"
    >
      <div class="section-heading">
        <h2 id="pricing-title">Mes tarifs</h2>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">Consultation</th>
              <th scope="col">Temps · Tarif</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <strong>Consultation allaitement - 1er rendez-vous</strong>
                <p>
                  Pour préparer votre allaitement ou poser toute question sur
                  votre allaitement en cours.
                </p>
              </td>
              <td>60 min · 50 €</td>
            </tr>
            <tr>
              <td>
                <strong>
                  Consultation de suivi - Réservé aux patientes déjà suivies
                </strong>
              </td>
              <td>60 min · 40 €</td>
            </tr>
            <tr>
              <td>
                <strong>SOS allaitement</strong>
                <p>
                  Une réponse rapide dans la journée pour les situations
                  urgentes, 7j/7.
                </p>
              </td>
              <td>30 min · 60 €</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="section reviews" aria-labelledby="reviews-title">
      <div class="review-content">
        <h2 id="reviews-title">Témoignages</h2>
        <TestimonialRotator />
        <Image
          class="reviews-photo"
          name="reviews"
          widths={[800, 1400]}
          width={1400}
          height={933}
          sizes="(min-width: 1280px) 1120px, 90vw"
          alt="Lauren souriante, en échange avec une maman au coin de la cheminée du cabinet"
        />
      </div>
    </section>

    <Faq />

    <section class="cta-section" id="rendez-vous" aria-labelledby="cta-title">
      <h2 id="cta-title">Faisons le point sur votre allaitement</h2>
      <BookingButton inverse={true} />
    </section>
  </main>
  <footer class="site-footer">Lauren Bouchet © Tous droits réservés</footer>
</div>
