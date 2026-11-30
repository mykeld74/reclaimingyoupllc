<script lang="ts">
	import ServicePageLayout from '#lib/components/ServicePageLayout.svelte';
	import { getService } from '#lib/content/services.ts';
	import image from '#lib/assets/service-trauma.jpg?enhanced';

	const service = getService('trauma-therapy-wheat-ridge-co')!;
</script>

<ServicePageLayout
	{service}
	{image}
	imageAlt="Two hands cradling a small repaired figurine in a woven nest, its cracks filled with gold."
	imageRatio="3 / 2"
/>
