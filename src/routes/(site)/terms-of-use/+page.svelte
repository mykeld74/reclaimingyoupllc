<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import LegalPage from '#lib/components/legal/LegalPage.svelte';
	import TermsOfUseContent from '#lib/components/legal/TermsOfUseContent.svelte';
	import { legalDocs } from '#lib/content/legal.ts';

	const doc = legalDocs.terms;
</script>

<Seo title={doc.title} description="Terms of use for the Reclaiming You PLLC website." noindex />

<LegalPage title={doc.title} updated={doc.updated}>
	<TermsOfUseContent />
</LegalPage>
