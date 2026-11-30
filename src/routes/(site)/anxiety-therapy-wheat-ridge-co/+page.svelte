<script lang="ts">
	import ServicePageLayout from '#lib/components/ServicePageLayout.svelte';
	import { getService } from '#lib/content/services.ts';
	import image from '#lib/assets/service-anxiety.jpg?enhanced';

	const service = getService('anxiety-therapy-wheat-ridge-co')!;
</script>

<ServicePageLayout
	{service}
	{image}
	imageAlt="A person slumped at a cluttered desk, head in hands."
	imageRatio="4 / 5"
/>
