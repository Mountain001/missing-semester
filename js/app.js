/* ========================================
   Missing Semester - Vue 3 应用
   ======================================== */

const { createApp, ref, computed, watch } = Vue;

const app = createApp({
    setup() {
        const page = ref('home');
        const currentYear = ref('2026');
        const currentLecture = ref(null);
        const searchQuery = ref('');
        const searchResults = ref([]);
        const navOpen = ref(false);
        const loading = ref(false);

        // 获取所有讲座的扁平列表
        const allLectures = computed(() => {
            const result = [];
            for (const [year, lectures] of Object.entries(lectureData)) {
                lectures.forEach(lec => {
                    result.push({ ...lec, year });
                });
            }
            return result;
        });

        // 获取年份数据
        const yearData = computed(() => lectureData[currentYear.value] || []);

        // 获取年份
        const years = computed(() => {
            return Object.entries(yearsMeta).map(([year, meta]) => ({
                year,
                ...meta,
                count: lectureData[year].length
            }));
        });

        // 过滤后的讲座列表
        const filteredLectures = computed(() => {
            const lectures = yearData.value;
            const query = searchQuery.value.toLowerCase().trim();
            if (!query) return lectures;

            return lectures.filter(lec =>
                lec.title.toLowerCase().includes(query) ||
                (lec.description || '').toLowerCase().includes(query) ||
                lec.presenter.toLowerCase().includes(query)
            );
        });

        // 渲染后的内容
        const renderedContent = computed(() => {
            if (!currentLecture.value || !currentLecture.value.content) return '';
            try {
                return marked.parse(currentLecture.value.content);
            } catch (e) {
                return `<p>内容渲染出错</p>`;
            }
        });

        // 导航
        function goHome() {
            page.value = 'home';
            currentLecture.value = null;
            searchQuery.value = '';
            searchResults.value = [];
            navOpen.value = false;
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function goYear(year) {
            currentYear.value = year;
            page.value = 'year';
            currentLecture.value = null;
            searchQuery.value = '';
            searchResults.value = [];
            navOpen.value = false;
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function goLecture(year, id) {
            const lectures = lectureData[year];
            if (!lectures) return;
            const lec = lectures.find(l => l.id === id);
            if (!lec) return;

            currentYear.value = year;
            currentLecture.value = lec;
            page.value = 'lecture';
            navOpen.value = false;
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // 搜索
        function onSearch() {
            const q = searchQuery.value.toLowerCase().trim();
            if (!q || q.length < 2) {
                searchResults.value = [];
                return;
            }

            const results = [];
            for (const [year, lectures] of Object.entries(lectureData)) {
                lectures.forEach(lec => {
                    const title = lec.title.toLowerCase();
                    const desc = (lec.description || '').toLowerCase();
                    const content = (lec.content || '').toLowerCase();
                    if (title.includes(q) || desc.includes(q) || content.includes(q)) {
                        // 找到匹配片段
                        let excerpt = '';
                        if (content.includes(q)) {
                            const idx = content.indexOf(q);
                            const start = Math.max(0, idx - 40);
                            const end = Math.min(content.length, idx + 60);
                            excerpt = '...' + content.slice(start, end).replace(/\n/g, ' ') + '...';
                        } else {
                            excerpt = desc || (lec.description || '');
                        }
                        results.push({
                            id: lec.id,
                            year: year,
                            title: lec.title,
                            excerpt: excerpt,
                            presenter: lec.presenter,
                            date: lec.date,
                            icon: lec.icon || '📖'
                        });
                    }
                });
            }

            searchResults.value = results.slice(0, 20);
        }

        // 格式化日期
        function formatDate(dateStr) {
            const d = new Date(dateStr);
            const y = d.getFullYear();
            const m = String(d.getMonth() + 1).padStart(2, '0');
            const day = String(d.getDate()).padStart(2, '0');
            return y + '年' + m + '月' + day + '日';
        }

        // 搜索防抖
        let searchTimer = null;
        function debouncedSearch() {
            if (searchTimer) clearTimeout(searchTimer);
            searchTimer = setTimeout(onSearch, 300);
        }

        // 监听搜索
        watch(searchQuery, () => {
            if (page.value === 'home') {
                debouncedSearch();
            }
        });

        return {
            page,
            currentYear,
            currentLecture,
            searchQuery,
            searchResults,
            navOpen,
            loading,
            yearData,
            years,
            filteredLectures,
            renderedContent,
            goHome,
            goYear,
            goLecture,
            onSearch,
            formatDate
        };
    }
});

app.mount('#app');
