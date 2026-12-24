---
layout: post
title: "Water part 2 - Don't sweat it, it's just a *phase* (mom)."
description: "Another physics lesson on water, now with extra thermodynamics!"
date:   2026-12-24
categories: ["Science"]
icon: "fas fa-running"
images:
 - image_path: /static/posts_img/Energy_types.png
 - image_path: /static/posts_img/Phase_changes.png
---

It's been too long since we last talked about water; we need to remedy this. So first, you already know your pasta water reaches 100°C before boiling (at atmospheric pressure) but do you know what happens from there? 

I know, I know, last time I tricked you in my introductory question but I assure you there is *absolutely* no trick here, so please answer without thinking too much. Does the water temperature:

* increase
* stay constant
* decrease

That's right, it stays constant as long as there is (liquid) water in the pot. It's weird right? You're still heating the pot, so energy is transferred into it, yet the temperature stays put. How is that? And how is that linked to the glabrous apes'[^1] superpower that is sweating? That's what we'll uncover in this episode of unsolicited water physics lessons by WST!

## The energy within

Let's begin with a reminder. In part 1, we defined temperature as the average velocity of particles (the punk mosh pit vs. slug tea dance). In physics terms we call it kinetic energy or the energy of movement. But wait, what is energy and why are there different types of it?

Fundamentally, energy is the universe's currency that can be traded to cause change in a system (move things, heat things, emit light...). It can neither be destroyed nor created, only exchanged: that's the **law of energy conservation**. Here's a diagram of all the common ways energy can be exchanged:

![energy type diagram]({{ site.baseurl }}{{ page.images[0].image_path }})
<p class="legend">The common forms of energy at our scale.</p>

Now as to why there are different types of energy, well... there aren't. Sure, at our scale they look different but they're manifestations of the same thing underneath: energy in movement (flying birds, photons, temperature...) or at rest (batteries, atomic nuclei, apples that may fall on unsuspecting physicists[^2]). 

Obviously it's more complicated than that, otherwise converting light to movement would be easy (it isn't), but that doesn't help us understand what's going on with our boiling water so let me be *less* exhaustive for once.

## Latent heat

Back to our pot then. You surely have this (fair) intuition that heating things raises their temperature. Yet, the pot's water is locked at 100°C. It's like all the heat we're adding is somehow *evaporating away*.

Actually, it is. Literally. You see, (water) molecules aren't simply billiard balls bouncing around: as they carry electrical charges, they attract and attach to each other like tiny magnets and separating them takes *energy*. 

This is where all the heat goes: when liquid water reaches its boiling point, any additional heat will be immediately used up to break the bonds between water molecules and turn them into vapor. That's called `latent heat`[^3], and for water it's **5.4x the amount of energy it takes to heat it from 0 to 100°C!**

Of course, the energy isn't lost; it's stored as potential energy and will be released once the temperature drops enough to let the water molecules settle down back into a liquid. As a general rule, a substance absorbs energy when it goes from solid to liquid to gas and gives it back the other way around:

![phase transition diagram]({{ site.baseurl }}{{ page.images[1].image_path }})
<p class="legend">Water's phase changes at standard pressure. ΔH is enthalpy: A fancy physicist shorthand for heat gained or lost at constant pressure (bonds broken, plus a bit extra to shove the air aside).</p>

"Wait, WST, if water heats up when it condenses, why doesn't it evaporate instantly again and get stuck in an infinite loop?" Thanks for the hypothetical question, non-reader. 

First, in most situations, some of that heat will transfer to the cooler surrounding particles as kinetic energy, meaning it no longer has enough energy to evaporate again. Meanwhile, in an insulated closed system, you do have a loop with perpetual flows from liquid to vapor and back again, similar to [part 1's](https://www.nonexistence.xyz/understand/2021/03/14/Water-pt1-the-boiling-point-was-a-lie.html) analogy of the full train arriving at a full station.

## Evaporative cooling

Still, part 1 was all about evaporation happening below 100°C. So where does the latent heat come from? Well, remember that the microscopic world is chaotic. By sheer chance, a particle can gain enough kinetic energy to break free, taking a huge amount of heat with it. 

As the highest-velocity particles fly away, the average kinetic energy in the liquid (and surroundings) decreases, so the temperature drops. Importantly, it doesn't mean the gas particles are very hot since they converted the extra kinetic energy into potential energy (latent heat). It's similar to a rocket trading its launch speed to escape Earth's gravity.

<figure>
  <video src="{{ '/static/posts_img/evaporation.mp4' | relative_url }}" autoplay loop muted playsinline controls width="100%" aria-label="Fast molecules escape a liquid and fill the space above as gas, while the liquid cools down"></video>
</figure>

This effect is called *evaporative cooling* and is so effective, so prominent, that our brains instinctively associate rapid cooling to wetness[^4]. It is also why sweating is such an absurd evolutionary advantage, as hinted at the start of the article.

## Glabrous apes' superpower 

If you're still wondering how exuding lukewarm water turns you into a war machine, picture this: You're an antelope, built like a sports car on stilts. It's midday, the savanna is baking. On the horizon, some weird, hairless ape with a pointy stick stumbles into view. Even though it's approaching at an unthreateningly slow pace, you burst into a sprint and leave it eating dust for good measure.

Because of your fur coat, you must stop running and pant to shed heat before long. Except, minutes later, a tiny glistening silhouette crests the hill, inexorably jogging. You run away again, already starting to overheat. After hours of this, your whole body finally gives out, and the bald monster calmly strolls up to collect dinner.

Horror movie scenario aside, you now understand that sweating is what allows us to cool down and run at the same time. Evaporating a glass's worth of sweat negates the heat of roughly 2 km of running, and it works even when the air is above your body temperature! This incredible cooling power is all due to water's gigantic latent heat. 

There is a fatal flaw, though, and we talked about it in part 1: evaporation only works as long as relative humidity is low enough. Hot, humid air makes it nearly impossible to cool down, which is why AC made tropical and subtropical regions way more hospitable to humans, and why climate change is busy undoing those gains...

## Wrapping up

Ok, we learned that temperature is only one half of the picture, with phase changes and latent heat making up a massive portion of what was unaccounted for. That reveals the second half of last time's lesson: at constant pressure, the boiling point isn't just the temperature where all water can exist as vapor; it's also the point where any extra heat serves only to accelerate the phase transition.

Meaning once your pot reaches 100°C, nearly all the heat from your cooktop is **wasted** turning water into steam rather than cooking your pasta. So if you want to save energy, always put a lid on your pot and turn down the heat once your water is simmering.

On the flip side, latent heat is why sweating is one of the few overpowered evolutionary traits we humans have. *Now excuse me, I need to go jog menacingly behind an antelope with a pointy stick.*

[^1]: That's not a new species, it's us, humans. We're the glabrous apes.
[^2]: Sorry to ruin a good story, but the apple never actually hit Newton's head. He just watched one fall.
[^3]: Fun fact: a thermometer only measures a medium's average kinetic energy, so latent energy is invisible to it.
[^4]: It's also because humans do not have dedicated receptors for "wetness".