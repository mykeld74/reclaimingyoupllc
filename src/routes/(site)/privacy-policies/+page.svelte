<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import LegalPage from '#lib/components/legal/LegalPage.svelte';
	import PrivacyPolicyContent from '#lib/components/legal/PrivacyPolicyContent.svelte';
	import { legalDocs } from '#lib/content/legal.ts';

	const doc = legalDocs.privacy;
</script>

<Seo title={doc.title} description="Privacy policy for the Reclaiming You PLLC website." noindex />

<LegalPage title={doc.title} updated={doc.updated}>
	<PrivacyPolicyContent />
</LegalPage>
