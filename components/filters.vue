<script setup lang="ts">
import { ref, onUnmounted, onBeforeMount, watch, onMounted } from "vue"

const filterProducts = defineModel<any[]>();

// Hacemos una copia local del arreglo original para no mutar el v-model directamente
const originalProducts = ref<any[]>([])

type RangePrice = {
    minPrice: number | null,
    maxPrice: number | null
}

// No default selections (empty by default)
const selectedCategory = ref<string>('')
const selectedBrand = ref<string>('')
const selectedRangePrice = ref<RangePrice>({ minPrice: null, maxPrice: null })
function onChangeCategoryFilter() {
    //Escucha cada vez que cambia fieldSet
    // console.log(filterProducts.value?.[0].category);
    console.log(selectedCategory.value);
    if (!selectedCategory.value) {
        filterProducts.value = [...originalProducts.value]
        return
    }
    const filtered = originalProducts.value?.filter(product => product.category === selectedCategory.value)
    filterProducts.value = filtered;
}

function onChangeBrandFilter() {
    //Filtar por la marca aqui
    //se deberia hacer algo como products.filter(item => item.marca === selectedBrand.value)
    //aqui deberia ir la logica para filtrar los productos
        if (!selectedBrand.value) {
                filterProducts.value = [...originalProducts.value]
                return
        }
        const filtered = originalProducts.value.filter(
        (product) => product.brand === selectedBrand.value
    )
    filterProducts.value = filtered
}

function onChangeRangePriceFilter() {
    const { minPrice, maxPrice } = selectedRangePrice.value
    // if both are null -> restore
    if (minPrice == null && maxPrice == null) {
        filterProducts.value = [...originalProducts.value]
        return
    }

    const filtered = originalProducts.value.filter((product) => {
        if (minPrice != null && product.price < minPrice) return false
        if (maxPrice != null && product.price > maxPrice) return false
        return true
    })
    filterProducts.value = filtered
}

watch(
  () => filterProducts.value,
  (newVal) => {
    if (originalProducts.value.length === 0 && Array.isArray(newVal)) {
      originalProducts.value = [...newVal] // copiamos el array
      console.log("Se ha ejecutado el Watch")
    }
  },
  { immediate: true }
)

onMounted(() => {
    //se deberia hacer algo antes de cargar este componente
    console.log(originalProducts.value);
})

function viewAll() {
    // reset filter UI
    selectedCategory.value = ''
    selectedBrand.value = ''
    selectedRangePrice.value = { minPrice: null, maxPrice: null }

    // restore original products (if available)
    if (originalProducts.value && originalProducts.value.length > 0) {
        filterProducts.value = [...originalProducts.value]
    }
}
</script>

<template>
    <div class="main-container">
        <div class="filter-container">
                <div class="filter-actions mb-3 flex items-center justify-between">
                    <div></div>
                    <button @click="viewAll" class="ver-todos">Ver todos</button>
                </div>
                <div class="category-filter">
                    <label class="filter-title">Categoría</label>
                <fieldset aria-labelledby="category-filter-label" class="radio-group" @change="onChangeCategoryFilter">
                    <legend id="category-filter-label" class="sr-only">Filtrar por categoría</legend>

                    <label>
                        <input type="radio" name="category" value="portatiles" v-model="selectedCategory" /> Portátiles
                    </label>

                    <label>
                        <input type="radio" name="category" value="escritorio" v-model="selectedCategory" /> Escritorio
                    </label>

                    <label>
                        <input type="radio" name="category" value="monitores" v-model="selectedCategory" /> Monitores
                    </label>

                    <label>
                        <input type="radio" name="category" value="accesorios" v-model="selectedCategory" /> Accesorios
                    </label>
                </fieldset>
            </div>
            <div class="brand-filter">
                <label class="filter-title">Marca</label>
                <fieldset aria-labelledby="brand-filter-label" class="radio-group" @change="onChangeBrandFilter">
                    <legend id="category-filter-label" class="sr-only">Marca</legend>
                    <label>
                        <input type="radio" name="brand" value="Dell" v-model="selectedBrand" /> Dell
                    </label>

                    <label>
                        <input type="radio" name="brand" value="HP" v-model="selectedBrand" /> HP
                    </label>

                    <label>
                        <input type="radio" name="brand" value="Lenovo" v-model="selectedBrand" /> Lenovo
                    </label>

                    <label>
                        <input type="radio" name="brand" value="Asus" v-model="selectedBrand" /> Asus
                    </label>
                </fieldset>
            </div>
            <div class="price-filter">
                <label class="filter-title">Precio</label>
                <fieldset aria-labelledby="price-filter-label" class="radio-group">
                    <legend id="price-filter-label" class="sr-only">Precio</legend>
                    <label>
                        <input type="number" name="minPrice" v-model="selectedRangePrice.minPrice"
                            @blur="onChangeRangePriceFilter" />
                    </label>
                    -
                    <label>
                        <input type="number" name="maxPrice" v-model="selectedRangePrice.maxPrice"
                            @blur="onChangeRangePriceFilter" />
                    </label>
                </fieldset>
            </div>
        </div>
    </div>
</template>

<style scoped>
.main-container {
    padding: 0.4rem;
}
.filter-container {
    display: flex;
    flex-direction: column;
    gap: 10px;
    max-width: 260px; /* smaller by default */
}
.filter-actions .ver-todos {
    background: #eef2ff;
    border: 1px solid #c7d2fe;
    color: #3730a3;
    padding: 6px 10px;
    border-radius: 8px;
    font-size: 0.88rem;
}
.filter-title {
    display: block;
    font-size: 0.86rem;
    font-weight: 600;
    color: #0f172a;
    margin-bottom: 6px;
}
.category-filter,
.brand-filter,
.price-filter {
    background: linear-gradient(180deg, #ffffff, #fbfdff);
    border: 1px solid #e6eef8;
    border-radius: 10px;
    padding: 10px;
    box-shadow: 0 6px 18px rgba(16,24,40,0.04);
}
.radio-group {
    display: flex;
    flex-direction: column;
    gap: 8px;
}
.radio-group label {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 6px 8px;
    border-radius: 8px;
    cursor: pointer;
}
.radio-group label:hover {
    background-color: #f1f5f9;
}
.radio-group input[type="radio"] {
    width: 14px;
    height: 14px;
    accent-color: #4f46e5;
}
.price-filter input[type="number"] {
    width: 100px;
    padding: 6px 8px;
    border: 1px solid #d1e3f8;
    border-radius: 8px;
    background: #fff;
    font-size: 0.92rem;
}
.price-filter label {
    display: inline-flex;
    align-items: center;
    gap: 8px;
}
.sr-only {
    position: absolute !important;
    width: 1px !important;
    height: 1px !important;
    padding: 0 !important;
    margin: -1px !important;
    overflow: hidden !important;
    clip: rect(0, 0, 0, 0) !important;
    white-space: nowrap !important;
    border: 0 !important;
}

/* Mobile: reduce sizes so filters don't occupy too much screen */
@media (max-width: 640px) {
    .filter-container {
        max-width: 100%;
        gap: 6px;
    }
    .category-filter,
    .brand-filter,
    .price-filter {
        padding: 8px;
        border-radius: 6px;
    }
    .filter-title {
        font-size: 0.78rem;
        margin-bottom: 4px;
    }
    .radio-group label {
        padding: 4px 6px;
    }
    .radio-group input[type="radio"] {
        width: 12px;
        height: 12px;
    }
    .price-filter input[type="number"] {
        width: 80px;
        padding: 5px 6px;
        font-size: 0.9rem;
    }
    .filter-actions .ver-todos {
        padding: 5px 8px;
        font-size: 0.82rem;
    }
}

@media (min-width: 1024px) {
    .filter-container {
        flex-direction: column;
    }
}
</style>