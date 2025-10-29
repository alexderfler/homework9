$(function () {
    var $navList = $("#navList");
    var $downloadButton = $("#downloadResume");
    var $projectSortControl = $("#projectSort");
    var $addSkillForm = $("#addSkillForm");
    var $newSkillInput = $("#newSkill");
    var $skillsList = $("#skillsList");

    renderNavigation();
    renderGreeting();
    renderResumeDownloads();
    renderExperience();
    renderEducation();
    renderSkills();

    if ($navList.length) {
        $navList.on("click", "a", function (event) {
            var targetSelector = $(this).attr("href");

            if (!targetSelector) {
                return;
            }

            var $target = $(targetSelector);

            if (!$target.length) {
                return;
            }

            event.preventDefault();

            $("html, body").animate(
                {
                    scrollTop: $target.offset().top,
                },
                600
            );
        });
    }

    if ($downloadButton.length) {
        $downloadButton.on("click", function () {
            resumeDownloadCount += 1;
            renderResumeDownloads();
        });
    }

    function sortProjects(order) {
        projects.sort(function (a, b) {
            var first = new Date(a.deadline).getTime();
            var second = new Date(b.deadline).getTime();

            if (order === "desc") {
                return second - first;
            }

            return first - second;
        });
    }

    var initialSortOrder = "asc";

    if ($projectSortControl.length) {
        initialSortOrder = $projectSortControl.val() || "asc";

        $projectSortControl.on("change", function () {
            var sortOrder = $(this).val();
            sortProjects(sortOrder);
            renderProjects();
        });
    }

    sortProjects(initialSortOrder);
    renderProjects();

    function skillExists(skillName, ignoreIndex) {
        var needle = skillName.toLowerCase();

        return skills.some(function (skill, index) {
            if (typeof ignoreIndex === "number" && index === ignoreIndex) {
                return false;
            }

            return skill.toLowerCase() === needle;
        });
    }

    function clearSkillInputs() {
        $addSkillForm.find("input[type='text']").val("");
        $newSkillInput.trigger("focus");
    }

    function handleNewSkillSubmission() {
        var newSkill = $.trim($newSkillInput.val());

        if (newSkill === "") {
            $newSkillInput.trigger("focus");
            return;
        }

        if (skillExists(newSkill)) {
            clearSkillInputs();
            return;
        }

        skills.push(newSkill);
        renderSkills();
        clearSkillInputs();
    }

    if ($addSkillForm.length && $newSkillInput.length) {
        $addSkillForm.on("submit", function (event) {
            event.preventDefault();
            handleNewSkillSubmission();
        });

        $newSkillInput.on("keydown", function (event) {
            if (event.key === "Enter") {
                event.preventDefault();
                handleNewSkillSubmission();
            } else if (event.key === "Escape") {
                event.preventDefault();
                clearSkillInputs();
            }
        });
    }

    if ($skillsList.length) {
        $skillsList
            .on("click", ".edit-skill", function () {
                var $item = $(this).closest("li");
                var index = parseInt($item.attr("data-index"), 10);

                if (isNaN(index)) {
                    return;
                }

                var currentSkill = skills[index];
                var updatedSkill = window.prompt(
                    "Update skill name:",
                    currentSkill
                );

                if (updatedSkill === null) {
                    return;
                }

                updatedSkill = $.trim(updatedSkill);

                if (updatedSkill === "") {
                    return;
                }

                if (skillExists(updatedSkill, index)) {
                    return;
                }

                skills[index] = updatedSkill;
                renderSkills();
            })
            .on("click", ".delete-skill", function () {
                var $item = $(this).closest("li");
                var index = parseInt($item.attr("data-index"), 10);

                if (isNaN(index)) {
                    return;
                }

                $item.slideUp(200, function () {
                    $item.remove();
                    skills.splice(index, 1);
                    renderSkills();
                });
            });
    }
});
