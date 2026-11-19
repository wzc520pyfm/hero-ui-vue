<script setup lang="ts">
import { professionsEn } from "./professions";
import ProfessionsPickerView from "./ProfessionsPickerView.vue";
</script>
<template>
  <ProfessionsPickerView
    :professions="professionsEn"
    trigger="Choose Occupation"
    dialog-label="Choose Occupation"
    search-label="Search occupations"
    search-placeholder="Search"
    empty="No occupations found."
    list-label="Occupations"
    selected-label="Selected:"
  />
</template>
