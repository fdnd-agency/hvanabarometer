<script>
    import Formtemplate from "$lib/molecules/Formtemplate.svelte";
    let formulier = {
        titel: "Geef je cijfer aan de HvA",
        intro: "Geef je mening over de HvA en licht je antwoorden toe.",
        vragen: [
            {
                id: 1,
                titel: "Welk cijfer geef je de HvA?",
                type: "rapportcijfer"
            },
            {
                id: 2,
                titel: "De aarde is plat.",
                type: "eens-oneens"
            },
            {
                id: 3,
                titel: "Wat is de hoofdstad van Nederland?",
                type: "meerkeuze",
                opties: ["Amsterdam", "Rotterdam", "Utrecht"]
            },
            {
                id: 4,
                titel: "Wat zou je willen verbeteren aan de HvA?",
                type: "openvraag"
            }
        ]
    };
</script>

<Formtemplate {formulier} />
